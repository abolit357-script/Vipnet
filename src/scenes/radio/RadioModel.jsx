import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import {
  EXPLODED_PARTS,
  LED_STRIP_POS,
  SOLUTIONS,
  clamp,
  getActiveLedIndex,
  getCityFactor,
  getExplodeFactor,
  rangeOpacity,
  smoothstep,
} from './timeline'

const _v = new THREE.Vector3()
const _world = new THREE.Vector3()

export function RadioModel({
  progressRef,
  labelPositionsRef,
  radioGroupRef,
}) {
  const { scene } = useGLTF('/models/radio.glb')
  const partRefs = useRef({})
  const ledMeshRefs = useRef([])
  const ledLightRef = useRef()
  const pcbTrackMats = useRef([])
  const radomeMats = useRef([])
  const explodeSmooth = useRef(0)
  const pcbPulsePhase = useRef(0)

  // Clone once so hot reload / strict mode never mutates cached GLTF
  const cloned = useMemo(() => {
    const root = scene.clone(true)
    const tracks = []
    const radomes = []

    root.traverse((obj) => {
      if (!obj.isMesh) return
      obj.castShadow = true
      obj.receiveShadow = true
      const mat = obj.material ? obj.material.clone() : null
      if (!mat) return
      obj.material = mat
      const name = (mat.name || '').toLowerCase()

      if (name === 'creme') {
        mat.color.set('#EAE3CE')
        mat.roughness = 0.42
        mat.metalness = 0.04
        radomes.push(mat)
      } else if (name === 'blanc') {
        mat.color.set('#E6E8EC')
        mat.roughness = 0.48
        mat.metalness = 0.06
      } else if (name === 'inox') {
        mat.color.set('#D5DAE0')
        mat.roughness = 0.2
        mat.metalness = 0.96
      } else if (name === 'cuivre') {
        mat.color.set('#D48D4A')
        mat.roughness = 0.24
        mat.metalness = 0.94
      } else if (name === 'pcb') {
        mat.color.set('#0B3529')
        mat.roughness = 0.36
        mat.metalness = 0.18
      } else if (name === 'piste') {
        mat.color.set('#F58220')
        mat.emissive.set('#F58220')
        mat.emissiveIntensity = 1.8
        mat.roughness = 0.25
        mat.metalness = 0.4
        mat.toneMapped = false
        tracks.push(mat)
      } else if (name === 'fonte') {
        mat.color.set('#6E7379')
        mat.roughness = 0.52
        mat.metalness = 0.82
      } else if (name === 'gris') {
        mat.color.set('#A5AAB2')
        mat.roughness = 0.36
        mat.metalness = 0.78
      } else if (name === 'noir') {
        mat.color.set('#14171D')
        mat.roughness = 0.55
        mat.metalness = 0.18
      }
    })

    pcbTrackMats.current = tracks
    radomeMats.current = radomes
    return root
  }, [scene])

  // Cache les 7 groupes nommés
  useEffect(() => {
    const map = {}
    EXPLODED_PARTS.forEach((p) => {
      const node = cloned.getObjectByName(p.key)
      if (node) {
        map[p.key] = node
        node.userData.baseZ = node.position.z
      }
    })
    partRefs.current = map
  }, [cloned])

  // Matériaux partagés pour le bandeau 4 LEDs (Scène 4)
  const bezelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#11151E',
        roughness: 0.38,
        metalness: 0.65,
      }),
    []
  )

  const ledMaterials = useMemo(
    () =>
      SOLUTIONS.map(
        () =>
          new THREE.MeshStandardMaterial({
            color: '#2A211C',
            emissive: '#F58220',
            emissiveIntensity: 0.25,
            roughness: 0.26,
            metalness: 0.12,
            toneMapped: false,
          })
      ),
    []
  )

  useEffect(() => {
    return () => {
      bezelMat.dispose()
      ledMaterials.forEach((m) => m.dispose())
    }
  }, [bezelMat, ledMaterials])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const p = progressRef.current
    pcbPulsePhase.current += dt

    // 1. Éclatement des 7 pièces le long de l'axe Z (amorti)
    const targetExplode = getExplodeFactor(p)
    explodeSmooth.current = THREE.MathUtils.damp(
      explodeSmooth.current,
      targetExplode,
      7.5,
      dt
    )
    const ef = explodeSmooth.current

    for (const part of EXPLODED_PARTS) {
      const node = partRefs.current[part.key]
      if (!node) continue
      const baseZ = node.userData.baseZ ?? 0
      // En Scène 1, on soulève davantage radome et source pour ouvrir le couloir PCB
      const extraInside =
        p < 0.16 && (part.key === 'radome' || part.key === 'source')
          ? (part.key === 'radome' ? 0.65 : 0.32) *
            (1 - smoothstep(0.08, 0.16, p))
          : 0
      node.position.z = baseZ + part.explodeZ * ef + extraInside
    }

    // 2. Légère transparence du radôme tout au début de la Scène 1 si proche
    const radomeGhost = p < 0.13 ? 1 - smoothstep(0.04, 0.12, p) : 0
    for (const mat of radomeMats.current) {
      const isTransparent = radomeGhost > 0.04
      if (mat.transparent !== isTransparent) {
        mat.transparent = isTransparent
        mat.needsUpdate = true
      }
      mat.opacity = 1 - radomeGhost * 0.72
      mat.depthWrite = radomeGhost < 0.4
    }

    // 3. Intensité des pistes orange sur la carte PCB (brille très fort en Scène 1 & 3)
    const insideGlow = 1 - smoothstep(0.12, 0.22, p)
    const explodeGlow = rangeOpacity(p, 0.32, 0.38, 0.5, 0.58)
    const pulse = 0.85 + 0.25 * Math.sin(pcbPulsePhase.current * 3.2)
    const trackIntensity = (0.9 + insideGlow * 2.4 + explodeGlow * 1.3) * pulse
    for (const mat of pcbTrackMats.current) {
      mat.emissiveIntensity = trackIntensity
    }

    // 4. Rotation subtile en vue d'ensemble (Scène 2) + flottement discret
    if (radioGroupRef.current) {
      const heroW = rangeOpacity(p, 0.14, 0.2, 0.31, 0.36)
      const cityW = getCityFactor(p)
      const t = state.clock.elapsedTime
      const targetRotY = heroW * Math.sin(t * 0.38) * 0.22
      const targetRotX = heroW * -0.05
      const targetPosY =
        heroW * Math.sin(t * 0.85) * 0.06 * (1 - cityW)
      radioGroupRef.current.rotation.y = THREE.MathUtils.damp(
        radioGroupRef.current.rotation.y,
        targetRotY,
        4.5,
        dt
      )
      radioGroupRef.current.rotation.x = THREE.MathUtils.damp(
        radioGroupRef.current.rotation.x,
        targetRotX,
        4.5,
        dt
      )
      radioGroupRef.current.position.y = THREE.MathUtils.damp(
        radioGroupRef.current.position.y,
        targetPosY,
        4.5,
        dt
      )
    }

    // 5. Animation des 4 voyants LED (Scène 4)
    const activeLed = getActiveLedIndex(p)
    const inLedScene = p >= 0.52 && p <= 0.71
    let litX = 0
    for (let i = 0; i < SOLUTIONS.length; i++) {
      const mat = ledMaterials[i]
      const mesh = ledMeshRefs.current[i]
      let targetIntensity = 0.55 // subtil halo en veille sur la radio
      let targetLift = 0
      if (inLedScene) {
        if (i === activeLed) {
          targetIntensity = 2.15
          targetLift = 0.012
          litX = SOLUTIONS[i].xOffset
        } else if (i < activeLed) {
          targetIntensity = 1.0
          targetLift = 0.004
        } else {
          targetIntensity = 0.14
          targetLift = 0
        }
      }
      mat.emissiveIntensity = THREE.MathUtils.damp(
        mat.emissiveIntensity,
        targetIntensity,
        8,
        dt
      )
      mat.color.set(
        inLedScene && i === activeLed
          ? '#F58220'
          : inLedScene && i < activeLed
            ? '#7D4114'
            : '#2A221E'
      )
      if (mesh) {
        mesh.position.z = THREE.MathUtils.damp(
          mesh.position.z,
          0.016 + targetLift,
          10,
          dt
        )
      }
    }
    if (ledLightRef.current) {
      ledLightRef.current.position.x = THREE.MathUtils.damp(
        ledLightRef.current.position.x,
        litX,
        8,
        dt
      )
      ledLightRef.current.intensity = THREE.MathUtils.damp(
        ledLightRef.current.intensity,
        inLedScene && activeLed >= 0 ? 0.72 : 0.0,
        6,
        dt
      )
    }

    // 6. Projection 2D temps réel des 7 points d'ancrage (Scène 3)
    const labelMap = labelPositionsRef?.current
    if (labelMap && p > 0.28 && p < 0.56) {
      const { width, height } = state.size
      const group = radioGroupRef.current
      for (const part of EXPLODED_PARTS) {
        const node = partRefs.current[part.key]
        const baseZ = node?.userData.baseZ ?? 0
        const currentZ = node ? node.position.z - baseZ : part.explodeZ * ef
        _v.set(part.anchor[0], part.anchor[1], part.anchor[2] + currentZ)
        if (group) {
          _world.copy(_v).applyMatrix4(group.matrixWorld)
        } else {
          _world.copy(_v)
        }
        _world.project(state.camera)
        labelMap[part.key] = {
          x: (_world.x * 0.5 + 0.5) * width,
          y: (-_world.y * 0.5 + 0.5) * height,
        }
      }
    }
  })

  // Le bandeau LED suit le radôme quand la vue s'éclate
  const radomeFollowRef = useRef()
  useFrame(() => {
    const radomeNode = partRefs.current.radome
    if (radomeFollowRef.current && radomeNode) {
      radomeFollowRef.current.position.z =
        radomeNode.position.z - (radomeNode.userData.baseZ ?? 0)
    }
  })

  return (
    <group ref={radioGroupRef} name="vipnet-radio-assembly">
      <primitive object={cloned} />

      {/* Bandeau intégré des 4 voyants Solutions (led_1 à led_4) — suit le radôme */}
      <group ref={radomeFollowRef}>
        <group position={LED_STRIP_POS} name="led_strip">
          {/* Boîtier anthracite encastré dans le radôme */}
          <mesh material={bezelMat} position={[0, 0, -0.002]}>
            <boxGeometry args={[0.98, 0.165, 0.032]} />
          </mesh>
          {/* Liseré supérieur métal fin */}
          <mesh position={[0, 0.084, 0.011]}>
            <boxGeometry args={[0.96, 0.006, 0.01]} />
            <meshStandardMaterial
              color="#CFD6E0"
              metalness={0.95}
              roughness={0.2}
            />
          </mesh>

          {/* 4 touches / voyants orange biseautés */}
          {SOLUTIONS.map((sol, i) => (
            <group key={sol.id} position={[sol.xOffset, 0, 0]} name={sol.id}>
              {/* Logement sombre */}
              <mesh position={[0, 0, 0.009]}>
                <boxGeometry args={[0.17, 0.105, 0.01]} />
                <meshStandardMaterial
                  color="#0B0E14"
                  roughness={0.6}
                  metalness={0.3}
                />
              </mesh>
              {/* Capot lumineux (led_1..led_4) */}
              <mesh
                ref={(el) => {
                  ledMeshRefs.current[i] = el
                }}
                material={ledMaterials[i]}
                position={[0, 0, 0.016]}
              >
                <boxGeometry args={[0.145, 0.078, 0.02]} />
              </mesh>
              {/* Fine fente lumineuse supérieure façon touche rétroéclairée */}
              <mesh position={[0, 0.024, 0.028]}>
                <boxGeometry args={[0.072, 0.008, 0.004]} />
                <meshBasicMaterial
                  color="#FFD1A3"
                  transparent
                  opacity={0.75}
                />
              </mesh>
            </group>
          ))}

          {/* Lumière orange locale suivant le voyant actif */}
          <pointLight
            ref={ledLightRef}
            position={[0, 0.04, 0.16]}
            color="#F58220"
            intensity={0.08}
            distance={1.6}
            decay={2}
          />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/models/radio.glb')
