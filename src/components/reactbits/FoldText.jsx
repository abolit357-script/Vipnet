import { useEffect, useRef, useState } from 'react'
import styles from './FoldText.module.css'

// Fold Text interactif :
// - Dépliage initial fluide en 3D (façon papier plié qui s'ouvre).
// - Interaction souris / doigt : chaque lettre se soulève et s'incline en 3D
//   autour du curseur comme une feuille pliée qu'on soulève, puis se repose à plat.
export function FoldText({
  text = '',
  lines,
  as: Tag = 'h2',
  className = '',
  onScroll = true,
  delay = 0,
  stagger = 22,
}) {
  const ref = useRef(null)
  const charRefs = useRef([])
  const rectsRef = useRef(null)
  const resetTimerRef = useRef(0)
  const reducedRef = useRef(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedRef.current) {
      setOpen(true)
      return
    }

    if (!onScroll) {
      setOpen(false)
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setOpen(true))
      })
      return () => cancelAnimationFrame(raf)
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOpen(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -4% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [onScroll, text, lines])

  useEffect(() => {
    return () => clearTimeout(resetTimerRef.current)
  }, [])

  // Capture la position des lettres une seule fois au début du survol/toucher (zéro layout thrashing)
  const cacheRects = () => {
    rectsRef.current = charRefs.current.map((el) => {
      if (!el) return null
      const r = el.getBoundingClientRect()
      return { cx: r.left + r.width * 0.5, cy: r.top + r.height * 0.5 }
    })
  }

  const applyLift = (clientX, clientY) => {
    if (reducedRef.current || !ref.current) return
    if (!rectsRef.current) cacheRects()
    const rects = rectsRef.current
    if (!rects) return

    clearTimeout(resetTimerRef.current)
    ref.current.dataset.active = 'true'
    ref.current.dataset.settling = 'false'

    const radius = window.innerWidth < 768 ? 96 : 132
    const isLightBg =
      document.documentElement.getAttribute('data-theme') === 'light' &&
      !ref.current.closest('[data-dark-surface="true"]')

    for (let i = 0; i < charRefs.current.length; i++) {
      const el = charRefs.current[i]
      const pos = rects[i]
      if (!el || !pos) continue

      const dx = clientX - pos.cx
      const dy = (clientY - pos.cy) * 1.25
      const dist = Math.hypot(dx, dy)

      if (dist >= radius) {
        el.style.transform = ''
        el.style.textShadow = ''
        continue
      }

      const raw = 1 - dist / radius
      const t = raw * raw * (3 - 2 * raw) // smoothstep
      const normX = Math.max(-1, Math.min(1, dx / radius))
      const liftY = -t * 15
      const liftZ = t * 32
      const rotX = -t * 42
      const rotY = normX * t * 22
      const scale = 1 + t * 0.08

      el.style.transform = `perspective(600px) translate3d(0, ${liftY.toFixed(1)}px, ${liftZ.toFixed(1)}px) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`
      el.style.textShadow = isLightBg
        ? `0 ${(t * 16).toFixed(1)}px ${(t * 22).toFixed(1)}px rgba(11, 16, 32, ${(t * 0.28).toFixed(2)})`
        : `0 ${(t * 16).toFixed(1)}px ${(t * 24).toFixed(1)}px rgba(0, 0, 0, ${(t * 0.55).toFixed(2)})`
    }
  }

  const resetLift = (holdMs = 0) => {
    const el = ref.current
    if (!el) return
    clearTimeout(resetTimerRef.current)

    const doReset = () => {
      el.dataset.active = 'false'
      el.dataset.settling = 'true'
      rectsRef.current = null
      for (const ch of charRefs.current) {
        if (!ch) continue
        ch.style.transform = ''
        ch.style.textShadow = ''
      }
    }

    if (holdMs > 0) {
      resetTimerRef.current = setTimeout(doReset, holdMs)
    } else {
      doReset()
    }
  }

  const lineList =
    Array.isArray(lines) && lines.length > 0 ? lines : [String(text || '')]

  // Réinitialise la table de refs avant rendu
  charRefs.current = []
  let charCounter = 0

  return (
    <Tag
      ref={ref}
      className={`${styles.root} ${className}`}
      data-open={open ? 'true' : 'false'}
      data-active="false"
      data-settling="false"
      aria-label={lineList.join(' ')}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') {
          cacheRects()
          applyLift(e.clientX, e.clientY)
        }
      }}
      onPointerDown={(e) => {
        cacheRects()
        applyLift(e.clientX, e.clientY)
      }}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse' || e.buttons > 0) {
          applyLift(e.clientX, e.clientY)
        }
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0]
        if (touch) applyLift(touch.clientX, touch.clientY)
      }}
      onPointerLeave={() => resetLift(0)}
      onPointerUp={(e) => {
        if (e.pointerType !== 'mouse') resetLift(180)
      }}
      onPointerCancel={() => resetLift(0)}
      onTouchEnd={() => resetLift(180)}
    >
      {lineList.map((line, li) => {
        const words = line.split(/\s+/).filter(Boolean)
        return (
          <span
            key={`line-${li}`}
            className={Array.isArray(lines) ? styles.lineRow : undefined}
            aria-hidden="true"
          >
            {words.map((word, wi) => (
              <span key={`w-${li}-${wi}`} className={styles.word}>
                {Array.from(word).map((ch, ci) => {
                  const idx = charCounter++
                  const charDelay = delay + Math.min(idx * stagger, 320)
                  return (
                    <span
                      key={`c-${li}-${wi}-${ci}`}
                      ref={(el) => {
                        charRefs.current[idx] = el
                      }}
                      className={styles.char}
                      style={{ '--fold-delay': `${charDelay}ms` }}
                    >
                      {ch}
                    </span>
                  )
                })}
              </span>
            ))}
          </span>
        )
      })}
    </Tag>
  )
}
