import { useEffect, useRef } from 'react'
import styles from './LensSwitch.module.css'

// Lens Switch inspiré directement de asset/UI/theme jour-nuit.md :
// sphère loupe avec distorsion en barillet des graduations, filament chaud & arc orbital
const TICK_COUNT = 21

export function LensSwitch({ theme, onToggle }) {
  const isLight = theme === 'light'
  const knobRef = useRef(null)
  const rimRef = useRef(null)
  const filamentRef = useRef(null)
  const lensCanvasRef = useRef(null)
  const targetRef = useRef(isLight ? 1 : 0)

  useEffect(() => {
    targetRef.current = isLight ? 1 : 0
  }, [isLight])

  useEffect(() => {
    let rafId
    let pos = targetRef.current
    let vel = 0
    let rimAngle = targetRef.current ? -90 : 90
    let rimVel = 0
    let glow = targetRef.current
    let last = performance.now()

    const canvas = lensCanvasRef.current
    const ctx = canvas?.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    if (canvas) {
      canvas.width = 32 * dpr
      canvas.height = 32 * dpr
    }

    const step = (now) => {
      const dt = Math.min(0.04, (now - last) / 1000)
      last = now
      const target = targetRef.current

      // Ressort de la sphère (léger dépassement organique)
      const k = 290
      const c = 21
      const acc = (target - pos) * k - vel * c
      vel += acc * dt
      pos += vel * dt

      // Étirement horizontal proportionnel à la vitesse (max 14%)
      const stretch = Math.min(0.14, Math.abs(vel) * 0.035)
      const sx = 1 + stretch
      const sy = 1 - stretch * 0.35

      // Arc orbital (180° anti-horaire par bascule)
      const rimTarget = target === 1 ? -90 : 90
      const rimAcc = (rimTarget - rimAngle) * 110 - rimVel * 14
      rimVel += rimAcc * dt
      rimAngle += rimVel * dt

      // Montée / descente douce du filament
      glow += (target - glow) * Math.min(1, dt * 9)

      const xPx = pos * 58 // 96 - 4 - 34 = 58px de course
      if (knobRef.current) {
        knobRef.current.style.transform = `translate3d(${xPx}px, 0, 0) scale(${sx}, ${sy})`
      }
      if (rimRef.current) {
        rimRef.current.style.transform = `rotate(${rimAngle}deg)`
      }
      if (filamentRef.current) {
        filamentRef.current.style.transform = `translateY(-50%) scaleX(${Math.max(0, Math.min(1, pos))})`
        filamentRef.current.style.opacity = String(glow * 0.92)
      }

      // Rendu optique de la sphère loupe avec distorsion en barillet des graduations dessous
      if (ctx) {
        ctx.save()
        ctx.scale(dpr, dpr)
        ctx.clearRect(0, 0, 32, 32)
        ctx.beginPath()
        ctx.arc(16, 16, 15.5, 0, Math.PI * 2)
        ctx.clip()

        // Fond de la lentille
        const bg = ctx.createRadialGradient(11, 10, 2, 16, 16, 18)
        if (glow > 0.5) {
          bg.addColorStop(0, 'rgba(255, 244, 232, 0.95)')
          bg.addColorStop(0.55, 'rgba(255, 168, 108, 0.52)')
          bg.addColorStop(1, 'rgba(255, 110, 28, 0.35)')
        } else {
          bg.addColorStop(0, 'rgba(235, 242, 255, 0.85)')
          bg.addColorStop(0.6, 'rgba(130, 162, 215, 0.28)')
          bg.addColorStop(1, 'rgba(14, 28, 56, 0.58)')
        }
        ctx.fillStyle = bg
        ctx.fillRect(0, 0, 32, 32)

        // Graduations magnifiées en barillet sous la sphère
        const kc = 18 + xPx // centre du bouton dans le rail (0..96)
        for (let i = 0; i < TICK_COUNT; i++) {
          const tx = 11 + (i / (TICK_COUNT - 1)) * 74
          const rel = (tx - kc) / 16
          if (Math.abs(rel) > 1.35) continue
          const mag = rel / (1 + 0.38 * rel * rel)
          const drawX = 16 + mag * 19
          const h = i % 5 === 0 ? 18 : 11
          ctx.fillStyle =
            glow > 0.5 && tx <= kc
              ? 'rgba(255, 92, 0, 0.78)'
              : glow > 0.5
                ? 'rgba(11, 16, 32, 0.38)'
                : 'rgba(255, 255, 255, 0.62)'
          ctx.fillRect(drawX - 0.6, 16 - h / 2, 1.2, h)
        }

        // Icône soleil / lune gravée au cœur de la lentille
        ctx.fillStyle = glow > 0.5 ? '#ff5a00' : '#f1f5f9'
        if (glow > 0.45) {
          ctx.beginPath()
          ctx.arc(16, 16, 3.6 * (glow * 0.4 + 0.6), 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.arc(16, 16, 4.4, 0, Math.PI * 2)
          ctx.fill()
          ctx.globalCompositeOperation = 'destination-out'
          ctx.beginPath()
          ctx.arc(18.2, 14.5, 3.6, 0, Math.PI * 2)
          ctx.fill()
          ctx.globalCompositeOperation = 'source-over'
        }

        // Reflet spéculaire supérieur + caustique inférieure
        const spec = ctx.createRadialGradient(11, 8, 1, 11, 8, 8)
        spec.addColorStop(0, 'rgba(255,255,255,0.92)')
        spec.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.fillStyle = spec
        ctx.fillRect(0, 0, 32, 32)

        // Contour verre fin
        ctx.strokeStyle = glow > 0.5 ? 'rgba(255, 195, 148, 0.9)' : 'rgba(255, 255, 255, 0.55)'
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.arc(16, 16, 15.2, 0, Math.PI * 2)
        ctx.stroke()

        ctx.restore()
      }

      rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <button
      type="button"
      className={styles.switch}
      data-mode={theme}
      role="switch"
      aria-checked={isLight}
      aria-label={isLight ? 'Activer le mode nuit' : 'Activer le mode jour'}
      title={isLight ? 'Passer en mode nuit' : 'Passer en mode jour'}
      onClick={onToggle}
    >
      <span className={styles.halo} aria-hidden="true" />
      <span className={styles.ticks} aria-hidden="true">
        {Array.from({ length: TICK_COUNT }).map((_, i) => (
          <span
            key={i}
            className={styles.tick}
            data-tall={i % 5 === 0 ? 'true' : 'false'}
            data-lit={i < 17 ? 'true' : 'false'}
          />
        ))}
      </span>
      <span ref={filamentRef} className={styles.filament} aria-hidden="true" />
      <span ref={knobRef} className={styles.knob}>
        <canvas ref={lensCanvasRef} className={styles.lensCanvas} />
        <svg ref={rimRef} viewBox="0 0 40 40" className={styles.rimArc} aria-hidden="true">
          <path
            d="M 8 11 A 15 15 0 0 1 32 11"
            fill="none"
            stroke={isLight ? '#FF6E1C' : '#7AA8FF'}
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.9"
          />
        </svg>
      </span>
    </button>
  )
}
