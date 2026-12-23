import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { sampleCamera } from './timeline'

const _target = new THREE.Vector3(0, 0, 0)
const _curLook = new THREE.Vector3(0, 0, 0)

export function CameraRig({ progressRef }) {
  const { camera } = useThree()
  const pointerRef = useRef({ x: 0, y: 0 })
  const initialized = useRef(false)

  useEffect(() => {
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const p = progressRef.current
    const sample = sampleCamera(p)

    // Parallaxe très légère et élégante à la souris (désactivée sur gros plans serrés)
    const parallaxScale = p > 0.52 && p < 0.7 ? 0.06 : 0.16
    const tx = sample.pos[0] + pointerRef.current.x * parallaxScale
    const ty = sample.pos[1] - pointerRef.current.y * parallaxScale * 0.65
    const tz = sample.pos[2]

    if (!initialized.current) {
      camera.position.set(tx, ty, tz)
      _curLook.set(sample.target[0], sample.target[1], sample.target[2])
      camera.fov = sample.fov
      camera.updateProjectionMatrix()
      camera.lookAt(_curLook)
      initialized.current = true
      return
    }

    camera.position.x = THREE.MathUtils.damp(camera.position.x, tx, 6.5, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, ty, 6.5, dt)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, tz, 6.5, dt)

    _target.set(sample.target[0], sample.target[1], sample.target[2])
    _curLook.x = THREE.MathUtils.damp(_curLook.x, _target.x, 7.0, dt)
    _curLook.y = THREE.MathUtils.damp(_curLook.y, _target.y, 7.0, dt)
    _curLook.z = THREE.MathUtils.damp(_curLook.z, _target.z, 7.0, dt)
    camera.lookAt(_curLook)

    if (Math.abs(camera.fov - sample.fov) > 0.05) {
      camera.fov = THREE.MathUtils.damp(camera.fov, sample.fov, 6, dt)
      camera.updateProjectionMatrix()
    }
  })

  return null
}
