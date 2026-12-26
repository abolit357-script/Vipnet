import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown } from '../Icons'
import styles from './SpotlightPillNav.module.css'

// Spotlight Tabs (style Dots) inspiré directement de asset/UI/nav-bar.md :
// - Faisceau lumineux en grille de points sur <canvas>
// - Pilule active encre noire animée par DEUX ressorts indépendants (bord gauche / bord droit)
// - Anneaux fantômes en pointillés & poussières lumineuses dérivantes
export function SpotlightPillNav({ items }) {
  const { pathname } = useLocation()
  const [openMenu, setOpenMenu] = useState(null)
  const wrapRef = useRef(null)
  const barRef = useRef(null)
  const itemRefs = useRef([])
  const pillRef = useRef(null)
  const poolRef = useRef(null)
  const hoverRef = useRef(null)
  const canvasRef = useRef(null)

  const activeIdx = Math.max(
    0,
    items.findIndex((item) =>
      item.children
        ? item.children.some((c) => c.to === pathname)
        : item.to === pathname
    )
  )

  const targetRef = useRef({ left: 6, right: 92 })
  const physicsRef = useRef({
    l: 6,
    r: 92,
    vl: 0,
    vr: 0,
    beamX: 49,
    beamW: 86,
  })

  useEffect(() => {
    setOpenMenu(null)
  }, [pathname])

  // Mesure des onglets & cible de la pilule active (re-mesure aussi au changement de langue)
  const labelKey = items.map((i) => i.label).join('|')
  useEffect(() => {
    const measure = () => {
      const bar = barRef.current
      const el = itemRefs.current[activeIdx]
      if (!bar || !el) return
      const bRect = bar.getBoundingClientRect()
      const eRect = el.getBoundingClientRect()
      targetRef.current = {
        left: eRect.left - bRect.left,
        right: eRect.right - bRect.left,
      }
    }
    measure()
    window.addEventListener('resize', measure)
    const id = setTimeout(measure, 120)
    return () => {
      window.removeEventListener('resize', measure)
      clearTimeout(id)
    }
  }, [activeIdx, labelKey])

  // Ferme les menus au clic extérieur / Échap
  useEffect(() => {
    const onDoc = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpenMenu(null)
      }
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  // Boucle d'animation rAF : ressorts asymétriques + faisceau de points canvas
  useEffect(() => {
    const canvas = canvasRef.current
    const bar = barRef.current
    if (!canvas || !bar) return
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const specks = Array.from({ length: 22 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: Math.random(),
      v: 0.14 + Math.random() * 0.22,
      s: 0.8 + Math.random() * 1.1,
    }))

    const PAD = 24
    const H = 62
    let rafId
    let last = performance.now()
    const start = last

    const frame = (now) => {
      if (document.hidden || (wrapRef.current && wrapRef.current.offsetParent === null)) {
        last = now
        rafId = requestAnimationFrame(frame)
        return
      }
      const dt = Math.min(0.04, (now - last) / 1000)
      last = now
      const t = (now - start) / 1000

      const p = physicsRef.current
      const tgt = targetRef.current
      const movingRight = tgt.left > p.l

      // Bord avant plus rigide -> la pilule s'étire organiquement pendant le trajet
      const kL = movingRight ? 180 : 320
      const kR = movingRight ? 320 : 180
      const cL = movingRight ? 22 : 26
      const cR = movingRight ? 26 : 22

      p.vl += ((tgt.left - p.l) * kL - p.vl * cL) * dt
      p.vr += ((tgt.right - p.r) * kR - p.vr * cR) * dt
      p.l += p.vl * dt
      p.r += p.vr * dt

      const w = Math.max(24, p.r - p.l)
      const cx = p.l + w * 0.5
      p.beamX += (cx - p.beamX) * Math.min(1, dt * 11)
      p.beamW += (w - p.beamW) * Math.min(1, dt * 11)

      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${p.l}px, 0, 0)`
        pillRef.current.style.width = `${w}px`
      }
      if (poolRef.current) {
        poolRef.current.style.transform = `translate3d(${p.beamX - p.beamW * 0.5}px, 0, 0)`
        poolRef.current.style.width = `${p.beamW}px`
      }

      // Redimensionne le canvas selon la largeur réelle de la barre
      const barW = bar.offsetWidth
      const cw = Math.max(100, barW + PAD * 2)
      if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(cw * dpr)
        canvas.height = Math.round(H * dpr)
      }

      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, cw, H)

      const bx = p.beamX + PAD
      const speed = Math.min(1, (Math.abs(p.vl) + Math.abs(p.vr)) / 700)
      const halfTop = p.beamW * (0.28 - speed * 0.14)
      const halfBot = p.beamW * (0.56 - speed * 0.28)
      const spacing = 11

      // Grille fixe de points illuminés dans le cône au-dessus de la pilule active
      for (let y = 6; y <= H - 8; y += spacing) {
        const ny = y / (H - 8)
        const breath = 1 + 0.08 * Math.sin(t * 2.1 + ny * 3.0)
        const half = (halfTop + (halfBot - halfTop) * ny) * breath

        for (let x = 8; x < cw - 8; x += spacing) {
          const dx = Math.abs(x - bx)
          const fade = Math.max(0, 1 - dx / (cw * 0.42))
          if (dx <= half) {
            // Point allumé corail / orange dans le faisceau
            const edge = 1 - dx / Math.max(1, half)
            const r = 1.0 + ny * 1.45 * (0.55 + edge * 0.45)
            const alpha = (0.14 + ny * 0.72) * (0.45 + edge * 0.55)
            ctx.fillStyle = speed > 0.35
              ? `rgba(17, 19, 24, ${alpha})`
              : `rgba(255, ${Math.round(126 - ny * 18)}, ${Math.round(85 - ny * 52)}, ${alpha})`
            ctx.beginPath()
            ctx.arc(x, y, r, 0, Math.PI * 2)
            ctx.fill()
          } else if (dx <= half + 14 && y > 14) {
            // Anneaux fantômes en pointillés juste à l'extérieur du cône
            ctx.strokeStyle = `rgba(255, 110, 28, ${0.22 * ny})`
            ctx.lineWidth = 0.8
            ctx.setLineDash([1.5, 2])
            ctx.beginPath()
            ctx.arc(x, y, 2.3, 0, Math.PI * 2)
            ctx.stroke()
            ctx.setLineDash([])
          } else if (dx < 140) {
            // Points éteints subtils du champ
            ctx.fillStyle = `rgba(100, 116, 139, ${0.14 * fade * ny})`
            ctx.beginPath()
            ctx.arc(x, y, 0.9, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }

      // Poussières lumineuses qui montent dans le faisceau
      for (const sp of specks) {
        sp.y -= sp.v * dt
        if (sp.y < 0) sp.y = 1
        const px = bx + (sp.x - 0.5) * halfBot * 1.6
        const py = sp.y * (H - 10)
        ctx.fillStyle = `rgba(255, 145, 90, ${Math.sin(sp.y * Math.PI) * 0.6})`
        ctx.beginPath()
        ctx.arc(px, py, sp.s, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.restore()
      rafId = requestAnimationFrame(frame)
    }

    rafId = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const onHoverItem = (idx) => {
    const bar = barRef.current
    const el = itemRefs.current[idx]
    const well = hoverRef.current
    if (!bar || !el || !well) return
    const bRect = bar.getBoundingClientRect()
    const eRect = el.getBoundingClientRect()
    well.style.transform = `translate3d(${eRect.left - bRect.left}px, 0, 0)`
    well.style.width = `${eRect.width}px`
    well.style.opacity = '1'
  }

  const onLeaveBar = () => {
    if (hoverRef.current) hoverRef.current.style.opacity = '0'
  }

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <canvas ref={canvasRef} className={styles.beamCanvas} aria-hidden="true" />
      <div ref={poolRef} className={styles.poolGlow} aria-hidden="true" />

      <nav
        ref={barRef}
        className={styles.bar}
        aria-label="Navigation principale"
        onMouseLeave={onLeaveBar}
      >
        <div ref={hoverRef} className={styles.hoverWell} aria-hidden="true" />
        <div ref={pillRef} className={styles.activePill} aria-hidden="true" />

        {items.map((item, idx) => {
          const isActive = idx === activeIdx
          if (!item.children) {
            return (
              <div
                key={item.label}
                ref={(el) => {
                  itemRefs.current[idx] = el
                }}
                className={styles.item}
                onMouseEnter={() => onHoverItem(idx)}
              >
                <Link
                  to={item.to}
                  className={styles.trigger}
                  data-active={isActive ? 'true' : 'false'}
                >
                  <span className={styles.dot} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </div>
            )
          }

          const isOpen = openMenu === item.label
          return (
            <div
              key={item.label}
              ref={(el) => {
                itemRefs.current[idx] = el
              }}
              className={styles.item}
              data-open={isOpen ? 'true' : 'false'}
              onMouseEnter={() => onHoverItem(idx)}
            >
              <button
                type="button"
                className={styles.trigger}
                data-active={isActive ? 'true' : 'false'}
                aria-expanded={isOpen}
                onClick={() => setOpenMenu(isOpen ? null : item.label)}
              >
                <span className={styles.dot} aria-hidden="true" />
                <span>{item.label}</span>
                <ChevronDown size={13} className={styles.chevron} />
              </button>

              {isOpen && (
                <div className={styles.dropdown} role="menu">
                  {item.children.map((child) => (
                    <Link
                      key={child.to}
                      to={child.to}
                      role="menuitem"
                      className={styles.dropdownLink}
                      data-active={pathname === child.to ? 'true' : 'false'}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>
    </div>
  )
}
