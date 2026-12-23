import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { Bloom, EffectComposer, ToneMapping, Vignette } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import * as THREE from 'three'
import { RadioModel } from './RadioModel'
import { CameraRig } from './CameraRig'
import { SignalWaves } from './SignalWaves'
import { CityTower } from './CityTower'
import { getCityFactor } from './timeline'

// Fond ciel crépuscule discret (de #061F4A vers horizon ambre en Scènes 5-6)
function TwilightBackdrop({ progressRef }) {
  const matRef = useRef()
  const fogRef = useRef()

  const uniforms = useMemo(
    () => ({
      uCity: { value: 0 },
    }),
    []
  )

  useFrame(() => {
    const city = getCityFactor(progressRef.current)
    if (matRef.current) {
      matRef.current.uniforms.uCity.value = city
    }
    if (fogRef.current) {
      fogRef.current.near = 28 - city * 8
      fogRef.current.far = 110 - city * 18
    }
  })

  return (
    <>
      <color attach="background" args={['#041330']} />
      <fog ref={fogRef} attach="fog" args={['#061B40', 26, 108]} />
      <mesh scale={135}>
        <sphereGeometry args={[1, 32, 24]} />
        <shaderMaterial
          ref={matRef}
          side={THREE.BackSide}
          depthWrite={false}
          uniforms={uniforms}
          vertexShader={`
            varying vec3 vWorldPos;
            void main() {
              vec4 wp = modelMatrix * vec4(position, 1.0);
              vWorldPos = normalize(wp.xyz);
              gl_Position = projectionMatrix * viewMatrix * wp;
            }
          `}
          fragmentShader={`
            uniform float uCity;
            varying vec3 vWorldPos;
            void main() {
              float h = clamp(vWorldPos.y * 0.5 + 0.5, 0.0, 1.0);
              vec3 abyss = vec3(0.012, 0.048, 0.135);
              vec3 nightBlue = vec3(0.024, 0.122, 0.290);
              vec3 studio = mix(abyss, nightBlue, smoothstep(0.15, 0.72, h));

              // Dégradé crépuscule orange/bleu inspiré de scene_exterieure.py
              vec3 horizon = vec3(0.76, 0.42, 0.22);
              vec3 mid = vec3(0.11, 0.21, 0.42);
              vec3 zenith = vec3(0.02, 0.075, 0.20);
              float e = clamp(vWorldPos.y * 1.15 + 0.22, 0.0, 1.0);
              vec3 sky = mix(horizon, mid, smoothstep(0.0, 0.34, e));
              sky = mix(sky, zenith, smoothstep(0.32, 0.85, e));

              vec3 col = mix(studio, sky, uCity * 0.68);
              gl_FragColor = vec4(col, 1.0);
            }
          `}
        />
      </mesh>
    </>
  )
}

function StudioLights({ progressRef }) {
  const rimRef = useRef()
  const keyRef = useRef()
  const pcbLightRef = useRef()

  useFrame(() => {
    const p = progressRef.current
    const city = getCityFactor(p)
    if (rimRef.current) {
      rimRef.current.intensity = 3.2 + city * 1.4
    }
    if (keyRef.current) {
      keyRef.current.intensity = 1.65 - city * 0.35
    }
    // Lumière macro interne active uniquement lorsque la radio est ouverte (Scène 1 & 3)
    if (pcbLightRef.current) {
      const inside = p < 0.14 ? 1.15 : p > 0.33 && p < 0.52 ? 0.8 : 0
      pcbLightRef.current.intensity = inside
    }
  })

  return (
    <>
      <ambientLight intensity={0.26} color="#9FBCEB" />
      <hemisphereLight args={['#B8D3FF', '#1E1B24', 0.44]} />

      {/* Lumière froide principale de face / 3/4 haut */}
      <directionalLight
        ref={keyRef}
        position={[5.0, 6.5, 6.8]}
        intensity={1.65}
        color="#DCE9FF"
      />

      {/* Contre-jour signature orange #F58220 */}
      <directionalLight
        ref={rimRef}
        position={[-5.5, 2.2, -5.5]}
        intensity={3.2}
        color="#F58220"
      />

      {/* Second rim froid très doux à droite pour découper le boîtier blanc */}
      <directionalLight
        position={[7.5, -1.5, -3.5]}
        intensity={1.1}
        color="#6FA2FF"
      />

      {/* Éclairage macro discret à l'intérieur du PCB (éteint quand le radôme est fermé) */}
      <pointLight
        ref={pcbLightRef}
        position={[0, 0, -0.02]}
        intensity={1.1}
        distance={2.6}
        decay={2}
        color="#FF9A3C"
      />

      {/* Studio virtuel pour des reflets inox / cuivre dignes d'un produit Apple */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#FFFFFF"
          position={[0, 6, 4]}
          scale={[10, 3, 1]}
          rotation={[Math.PI / 3, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#F58220"
          position={[-6, 1, -4]}
          scale={[4, 8, 1]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#80B2FF"
          position={[6, 2, 2]}
          scale={[4, 6, 1]}
          rotation={[0, -Math.PI / 2.6, 0]}
        />
      </Environment>
    </>
  )
}

export function RadioScene({ progressRef, labelPositionsRef, isMobile }) {
  const radioGroupRef = useRef()

  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 1.5]}
      camera={{ fov: 40, near: 0.05, far: 260, position: [-0.52, -0.42, 0.12] }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
    >
      <TwilightBackdrop progressRef={progressRef} />
      <StudioLights progressRef={progressRef} />
      <CameraRig progressRef={progressRef} />

      <Suspense fallback={null}>
        <RadioModel
          progressRef={progressRef}
          labelPositionsRef={labelPositionsRef}
          radioGroupRef={radioGroupRef}
        />
        <SignalWaves progressRef={progressRef} />
        <CityTower progressRef={progressRef} />
      </Suspense>

      <EffectComposer multisampling={0} frameBufferType={THREE.HalfFloatType}>
        <Bloom
          mipmapBlur
          luminanceThreshold={0.92}
          intensity={isMobile ? 0.42 : 0.62}
          radius={0.68}
        />
        <Vignette eskil={false} offset={0.28} darkness={0.55} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      </EffectComposer>
    </Canvas>
  )
}
