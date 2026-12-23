import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { CLIENT_ROOF_POS, getCityFactor, getPulseFactor, smoothstep } from './timeline'

// PRNG déterministe pour une ville identique à chaque chargement
function mulberry32(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function CityTower({ progressRef }) {
  const groupRef = useRef()
  const pulseBallRef = useRef()
  const pulseRingRef = useRef()
  const pulseArcMatRef = useRef()
  const windowMatRef = useRef()
  const clientWindowMatRef = useRef()
  const buildingsRef = useRef()
  const windowsRef = useRef()

  const { scene: nervureeScene } = useGLTF('/models/radio_nervuree.glb')
  const { scene: compacteScene } = useGLTF('/models/radio_compacte.glb')

  const nervuree = useMemo(() => nervureeScene.clone(true), [nervureeScene])
  const compacte = useMemo(() => compacteScene.clone(true), [compacteScene])
  const clientDish = useMemo(() => compacteScene.clone(true), [compacteScene])

  // Paramètres du pylône (inspirés directement de scene_exterieure.py, convertis Z-up -> Y-up)
  const MAST_X = -0.18
  const MAST_Z = -0.78
  const TOWER_X = -0.18
  const TOWER_Z = -2.25
  const TOWER_R = 1.0
  const GROUND_Y = -20

  const struts = useMemo(() => {
    const items = []
    const legs = [-90, 30, 150].map((deg) => {
      const a = (deg * Math.PI) / 180
      return [TOWER_X + TOWER_R * Math.cos(a), TOWER_Z + TOWER_R * Math.sin(a)]
    })
    const addBar = (a, b, r) => {
      const va = new THREE.Vector3(...a)
      const vb = new THREE.Vector3(...b)
      const dir = new THREE.Vector3().subVectors(vb, va)
      const len = dir.length()
      const mid = new THREE.Vector3().addVectors(va, vb).multiplyScalar(0.5)
      const quat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        dir.normalize()
      )
      items.push({ pos: mid, quat, len, r })
    }

    // 3 montants principaux
    for (const [lx, lz] of legs) {
      addBar([lx, GROUND_Y, lz], [lx, 3.2, lz], 0.068)
    }

    // Treillis horizontal + diagonal
    for (let y = GROUND_Y; y < 2.8; y += 1.65) {
      for (let k = 0; k < 3; k++) {
        const [x1, z1] = legs[k]
        const [x2, z2] = legs[(k + 1) % 3]
        addBar([x1, y, z1], [x2, y, z2], 0.025)
        addBar([x1, y, z1], [x2, y + 1.65, z2], 0.02)
      }
    }

    // Bras d'attache mât <-> pylône
    for (const y of [1.1, -1.5, -4.4, -7.2, -10.5]) {
      addBar([MAST_X, y, MAST_Z], [TOWER_X, y, TOWER_Z + TOWER_R], 0.055)
    }
    return items
  }, [])

  // Ville stylisée instanciée (bâtiments + fenêtres ambre)
  const { bData, wData } = useMemo(() => {
    const rand = mulberry32(42)
    const b = []
    const w = []

    for (let i = 0; i < 240; i++) {
      const x = -55 + rand() * 115
      const z = -60 + rand() * 110
      // Laisse un dégagement autour du pylône et du bâtiment client
      if (Math.hypot(x - TOWER_X, z - TOWER_Z) < 6.5) continue
      if (Math.hypot(x - CLIENT_ROOF_POS[0], z - CLIENT_ROOF_POS[2]) < 5.5) continue

      const h = 2.0 + rand() * 9.5
      const lw = 2.0 + rand() * 3.6
      b.push({ x, y: GROUND_Y + h / 2, z, sx: lw, sy: h, sz: lw })

      const winCount = 2 + Math.floor(rand() * 3)
      for (let k = 0; k < winCount; k++) {
        const side = Math.floor(rand() * 2)
        const wy = GROUND_Y + (0.25 + rand() * 0.65) * h
        if (side === 0) {
          w.push({
            x: x + (rand() - 0.5) * lw * 0.68,
            y: wy,
            z: z + lw / 2 + 0.04,
            sx: 0.34,
            sy: 0.42,
            sz: 0.06,
          })
        } else {
          w.push({
            x: x - lw / 2 - 0.04,
            y: wy,
            z: z + (rand() - 0.5) * lw * 0.68,
            sx: 0.06,
            sy: 0.42,
            sz: 0.34,
          })
        }
      }
    }
    return { bData: b, wData: w }
  }, [])

  useEffect(() => {
    const dummy = new THREE.Object3D()
    if (buildingsRef.current) {
      bData.forEach((d, i) => {
        dummy.position.set(d.x, d.y, d.z)
        dummy.scale.set(d.sx, d.sy, d.sz)
        dummy.updateMatrix()
        buildingsRef.current.setMatrixAt(i, dummy.matrix)
      })
      buildingsRef.current.instanceMatrix.needsUpdate = true
    }
    if (windowsRef.current) {
      wData.forEach((d, i) => {
        dummy.position.set(d.x, d.y, d.z)
        dummy.scale.set(d.sx, d.sy, d.sz)
        dummy.updateMatrix()
        windowsRef.current.setMatrixAt(i, dummy.matrix)
      })
      windowsRef.current.instanceMatrix.needsUpdate = true
    }
  }, [bData, wData])

  // Courbe de liaison radio entre le pylône VIPNET et le bâtiment client
  const linkCurve = useMemo(() => {
    const start = new THREE.Vector3(0, 0.1, 0.25)
    const end = new THREE.Vector3(
      CLIENT_ROOF_POS[0],
      CLIENT_ROOF_POS[1] + 1.0,
      CLIENT_ROOF_POS[2]
    )
    const mid = new THREE.Vector3(
      (start.x + end.x) * 0.5,
      Math.max(start.y, end.y) + 2.4,
      (start.z + end.z) * 0.5
    )
    return new THREE.QuadraticBezierCurve3(start, mid, end)
  }, [])

  const arcGeo = useMemo(
    () => new THREE.TubeGeometry(linkCurve, 64, 0.048, 8, false),
    [linkCurve]
  )

  const steelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#8E96A3',
        metalness: 0.86,
        roughness: 0.36,
      }),
    []
  )

  useEffect(() => {
    return () => {
      arcGeo.dispose()
      steelMat.dispose()
    }
  }, [arcGeo, steelMat])

  const _pt = useMemo(() => new THREE.Vector3(), [])

  useFrame((state) => {
    const p = progressRef.current
    const city = getCityFactor(p)
    if (!groupRef.current) return

    groupRef.current.visible = city > 0.01
    if (!groupRef.current.visible) return

    // Le décor extérieur remonte doucement en place dès la Scène 5
    const yOffset = (1 - city) * -4.0
    groupRef.current.position.y = yOffset

    const pulseT = getPulseFactor(p)
    const arrival = smoothstep(0.81, 0.86, p)
    const t = state.clock.elapsedTime

    // Position de la boule d'impulsion orange le long de la liaison
    if (pulseBallRef.current) {
      const traveling = p < 0.86 ? pulseT : (t * 0.28) % 1
      linkCurve.getPoint(traveling, _pt)
      pulseBallRef.current.position.copy(_pt)
      const s = 0.24 + Math.sin(t * 9) * 0.04
      pulseBallRef.current.scale.setScalar(city > 0.3 ? s : 0.001)
    }

    if (pulseArcMatRef.current) {
      pulseArcMatRef.current.opacity =
        city * (0.25 + smoothstep(0.71, 0.78, p) * 0.55)
    }

    // Onde d'arrivée au toit du client
    if (pulseRingRef.current) {
      const ringCycle = (t * 0.8) % 1
      const s = 0.3 + ringCycle * 3.0
      pulseRingRef.current.scale.set(s, s, 1)
      pulseRingRef.current.material.opacity =
        (arrival > 0.05 ? 1 : 0) * Math.sin(ringCycle * Math.PI) * 0.85
    }

    // Les fenêtres s'allument chaleureusement à l'arrivée du signal
    if (windowMatRef.current) {
      windowMatRef.current.emissiveIntensity = 0.55 + arrival * 1.45
    }
    if (clientWindowMatRef.current) {
      clientWindowMatRef.current.emissiveIntensity = 0.35 + arrival * 3.4
    }
  })

  const clientH = CLIENT_ROOF_POS[1] - GROUND_Y

  return (
    <group ref={groupRef} name="city-tower-world" visible={false}>
      {/* Mât principal derrière la radio */}
      <mesh
        material={steelMat}
        position={[MAST_X, -4.6, MAST_Z]}
      >
        <cylinderGeometry args={[0.115, 0.115, 13.8, 20]} />
      </mesh>
      {/* Colliers inox sur le mât */}
      {[-0.22, -0.62].map((y) => (
        <mesh
          key={y}
          material={steelMat}
          position={[MAST_X, y, MAST_Z]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.145, 0.024, 10, 32]} />
        </mesh>
      ))}

      {/* Pylône en treillis triangulaire */}
      {struts.map((s, i) => (
        <mesh
          key={i}
          material={steelMat}
          position={s.pos}
          quaternion={s.quat}
        >
          <cylinderGeometry args={[s.r, s.r, s.len, 10]} />
        </mesh>
      ))}

      {/* Radios secondaires issues de asset/blender */}
      <primitive
        object={nervuree}
        position={[0.92, -3.3, -1.1]}
        scale={0.78}
        rotation={[0, 0.42, 0]}
      />
      <primitive
        object={compacte}
        position={[-1.38, -5.5, -1.1]}
        scale={0.78}
        rotation={[0, -0.35, 0]}
      />

      {/* Sol urbain */}
      <mesh position={[0, GROUND_Y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[320, 320]} />
        <meshStandardMaterial color="#0A1428" roughness={0.94} metalness={0.08} />
      </mesh>

      {/* Ville nocturne stylisée */}
      <instancedMesh
        ref={buildingsRef}
        args={[null, null, bData.length]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#182742" roughness={0.82} metalness={0.14} />
      </instancedMesh>
      <instancedMesh
        ref={windowsRef}
        args={[null, null, wData.length]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          ref={windowMatRef}
          color="#FFB45A"
          emissive="#FFA448"
          emissiveIntensity={1.2}
          toneMapped={false}
        />
      </instancedMesh>

      {/* Bâtiment client cible (Scène 5) */}
      <group
        position={[CLIENT_ROOF_POS[0], GROUND_Y + clientH / 2, CLIENT_ROOF_POS[2]]}
      >
        <mesh>
          <boxGeometry args={[4.6, clientH, 4.6]} />
          <meshStandardMaterial
            color="#1E3050"
            roughness={0.62}
            metalness={0.28}
          />
        </mesh>
        {/* Bandeaux de fenêtres qui s'illuminent à l'arrivée de l'impulsion */}
        {[-2.2, -0.8, 0.6, 2.0, 3.4].map((wy) => (
          <mesh key={wy} position={[0, wy, 2.34]}>
            <boxGeometry args={[3.4, 0.48, 0.08]} />
            <meshStandardMaterial
              ref={wy === 2.0 ? clientWindowMatRef : undefined}
              color="#FFBE6B"
              emissive="#F58220"
              emissiveIntensity={2.0}
              toneMapped={false}
            />
          </mesh>
        ))}
        {/* Antenne réceptrice client sur le toit */}
        <mesh material={steelMat} position={[0, clientH / 2 + 0.55, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 1.1, 12]} />
        </mesh>
        <primitive
          object={clientDish}
          position={[0, clientH / 2 + 1.0, 0]}
          scale={0.65}
          rotation={[0, -2.35, 0]}
        />
      </group>

      {/* Arc de liaison radio orange + impulsion */}
      <mesh geometry={arcGeo}>
        <meshBasicMaterial
          ref={pulseArcMatRef}
          color="#F58220"
          transparent
          opacity={0.6}
          toneMapped={false}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh ref={pulseBallRef}>
        <sphereGeometry args={[1, 20, 20]} />
        <meshBasicMaterial
          color="#FFD099"
          toneMapped={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Onde de confirmation sur le bâtiment client */}
      <mesh
        ref={pulseRingRef}
        position={[CLIENT_ROOF_POS[0], CLIENT_ROOF_POS[1] + 1.0, CLIENT_ROOF_POS[2]]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[1, 0.045, 10, 48]} />
        <meshBasicMaterial
          color="#F58220"
          transparent
          opacity={0}
          toneMapped={false}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

useGLTF.preload('/models/radio_nervuree.glb')
useGLTF.preload('/models/radio_compacte.glb')
