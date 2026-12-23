import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getCityFactor, rangeOpacity } from './timeline'

const WAVE_COUNT = 5

export function SignalWaves({ progressRef }) {
  const ringRefs = useRef([])
  const particlesRef = useRef()

  const ringMats = useMemo(
    () =>
      Array.from(
        { length: WAVE_COUNT },
        () =>
          new THREE.MeshBasicMaterial({
            color: '#F58220',
            transparent: true,
            opacity: 0,
            toneMapped: false,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
      ),
    []
  )

  const particleGeo = useMemo(() => {
    const count = 90
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 0.6 + Math.random() * 2.6
      const a = Math.random() * Math.PI * 2
      pos[i * 3] = Math.cos(a) * r
      pos[i * 3 + 1] = Math.sin(a) * r
      pos[i * 3 + 2] = 0.2 + Math.random() * 4.5
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return geo
  }, [])

  const particleMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#FFA14A',
        size: 0.032,
        transparent: true,
        opacity: 0,
        toneMapped: false,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  )

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const p = progressRef.current
    const heroVis = rangeOpacity(p, 0.14, 0.2, 0.31, 0.35)
    const finaleVis = getCityFactor(p)
    const strength = Math.max(heroVis, finaleVis * 0.92)
    const t = state.clock.elapsedTime

    for (let i = 0; i < WAVE_COUNT; i++) {
      const mesh = ringRefs.current[i]
      const mat = ringMats[i]
      if (!mesh || !mat) continue

      const cycle = ((t * 0.36 + i / WAVE_COUNT) % 1 + 1) % 1
      const scale = 0.25 + cycle * (2.6 + finaleVis * 1.4)
      mesh.scale.set(scale, scale, 1)
      mesh.position.z = 0.28 + cycle * (2.8 + finaleVis * 2.2)

      // Fondu propre au départ et à la disparition
      const fade = Math.sin(cycle * Math.PI)
      mat.opacity = fade * strength * (0.48 + finaleVis * 0.22)
      mesh.visible = mat.opacity > 0.005
    }

    if (particlesRef.current) {
      particleMat.opacity = strength * 0.42
      particlesRef.current.rotation.z += dt * 0.06
      particlesRef.current.visible = particleMat.opacity > 0.01
    }
  })

  return (
    <group name="signal-waves">
      {Array.from({ length: WAVE_COUNT }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            ringRefs.current[i] = el
          }}
          material={ringMats[i]}
          position={[0, 0, 0.35]}
        >
          <torusGeometry args={[1, 0.0085, 10, 88]} />
        </mesh>
      ))}
      <points
        ref={particlesRef}
        geometry={particleGeo}
        material={particleMat}
      />
    </group>
  )
}
