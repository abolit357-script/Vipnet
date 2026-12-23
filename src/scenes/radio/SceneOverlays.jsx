import { useEffect, useRef } from 'react'
import {
  EXPLODED_PARTS,
  NAV_ITEMS,
  SCENES,
  SOLUTIONS,
  getActiveLedIndex,
  rangeOpacity,
  smoothstep,
} from './timeline'
import styles from '../../App.module.css'

export function SceneOverlays({
  progressRef,
  labelPositionsRef,
  onJumpTo,
}) {
  const scrollHintRef = useRef()
  const heroRef = useRef()
  const explodedWrapRef = useRef()
  const explodedCopyRef = useRef()
  const lineRefs = useRef({})
  const dotRefs = useRef({})
  const labelRefs = useRef({})
  const ledsRef = useRef()
  const solutionItemRefs = useRef([])
  const linkRef = useRef()
  const finaleRef = useRef()
  const progressBarRef = useRef()
  const navDotRefs = useRef({})

  // Synchronise tous les calques HTML & SVG directement en rAF (0 re-render React)
  useEffect(() => {
    let rafId
    const tick = () => {
      const p = progressRef.current
      const w = window.innerWidth
      const h = window.innerHeight

      // Barre de progression orange en haut de l'écran
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p})`
      }

      // Indicateur de section active dans la barre de nav
      const activeSection =
        p < SCENES.hero.start
          ? 'inside'
          : p < SCENES.exploded.start
            ? 'hero'
            : p < SCENES.leds.start
              ? 'exploded'
              : p < SCENES.link.start
                ? 'leds'
                : p < SCENES.finale.start
                  ? 'link'
                  : 'finale'
      for (const item of NAV_ITEMS) {
        const el = navDotRefs.current[item.id]
        if (!el) continue
        el.dataset.active = item.id === activeSection ? 'true' : 'false'
      }

      // Hint de défilement (disparaît dès le début du scroll)
      if (scrollHintRef.current) {
        const o = 1 - smoothstep(0.01, 0.08, p)
        scrollHintRef.current.style.opacity = o
        scrollHintRef.current.style.transform = `translate3d(-50%, ${(1 - o) * 16}px, 0)`
      }

      // Scène 2 : Vue d'ensemble héros
      if (heroRef.current) {
        const o = rangeOpacity(p, 0.16, 0.21, 0.29, 0.34)
        heroRef.current.style.opacity = o
        heroRef.current.style.transform = `translate3d(-50%, ${(1 - o) * 20}px, 0)`
        heroRef.current.style.pointerEvents = o > 0.2 ? 'auto' : 'none'
      }

      // Scène 3 : Vue éclatée + lignes de légende reliées aux vraies pièces 3D
      const expO = rangeOpacity(p, 0.35, 0.4, 0.49, 0.54)
      if (explodedWrapRef.current) {
        explodedWrapRef.current.style.opacity = expO
      }
      if (explodedCopyRef.current) {
        explodedCopyRef.current.style.opacity = expO
        explodedCopyRef.current.style.transform = `translate3d(0, ${(1 - expO) * 22}px, 0)`
      }
      if (expO > 0.01 && labelPositionsRef.current) {
        const labelX = w < 768 ? 16 : Math.max(36, w * 0.04)
        const lineStartX = w < 768 ? 148 : labelX + 214

        for (const part of EXPLODED_PARTS) {
          const proj = labelPositionsRef.current[part.key]
          const ly = (part.screenY / 100) * h
          const lblEl = labelRefs.current[part.key]
          if (lblEl) {
            lblEl.style.left = `${labelX}px`
            lblEl.style.top = `${ly}px`
          }
          if (proj) {
            const lineEl = lineRefs.current[part.key]
            const dotEl = dotRefs.current[part.key]
            if (lineEl) {
              const elbowX = Math.max(lineStartX + 22, Math.min(proj.x - 28, w * 0.42))
              lineEl.setAttribute(
                'd',
                `M ${lineStartX} ${ly} L ${elbowX} ${ly} L ${proj.x} ${proj.y}`
              )
            }
            if (dotEl) {
              dotEl.setAttribute('cx', proj.x)
              dotEl.setAttribute('cy', proj.y)
            }
          }
        }
      }

      // Scène 4 : Les 4 voyants Solutions
      const ledO = rangeOpacity(p, 0.54, 0.58, 0.67, 0.72)
      if (ledsRef.current) {
        ledsRef.current.style.opacity = ledO
        ledsRef.current.style.transform = `translate3d(0, ${(1 - ledO) * 24}px, 0)`
        ledsRef.current.style.pointerEvents = ledO > 0.2 ? 'auto' : 'none'
      }
      const activeLed = getActiveLedIndex(p)
      solutionItemRefs.current.forEach((el, idx) => {
        if (!el) return
        el.dataset.active = idx === activeLed ? 'true' : 'false'
        el.dataset.lit = idx <= activeLed ? 'true' : 'false'
      })

      // Scène 5 : Liaison radio VIPCONNECT
      if (linkRef.current) {
        const o = rangeOpacity(p, 0.72, 0.77, 0.84, 0.88)
        linkRef.current.style.opacity = o
        linkRef.current.style.transform = `translate3d(0, ${(1 - o) * 22}px, 0)`
        linkRef.current.style.pointerEvents = o > 0.2 ? 'auto' : 'none'
      }

      // Scène 6 : Plan final Contactez-nous
      if (finaleRef.current) {
        const o = smoothstep(0.88, 0.94, p)
        finaleRef.current.style.opacity = o
        finaleRef.current.style.transform = `translate3d(-50%, ${(1 - o) * 20}px, 0)`
        finaleRef.current.style.pointerEvents = o > 0.2 ? 'auto' : 'none'
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [progressRef, labelPositionsRef])

  return (
    <div className={styles.overlayLayer}>
      {/* Barre de progression très fine */}
      <div className={styles.progressTrack}>
        <div ref={progressBarRef} className={styles.progressFill} />
      </div>

      {/* Header fixe discret façon Vibetyper */}
      <header className={styles.header}>
        <button
          type="button"
          className={styles.brandBtn}
          onClick={() => onJumpTo(0)}
          aria-label="VIPNET — Retour au début"
        >
          <img
            src="/images/logo-white.png"
            alt="VIPNET"
            className={styles.brandLogo}
          />
        </button>

        <nav className={styles.nav} aria-label="Navigation des scènes">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              ref={(el) => {
                navDotRefs.current[item.id] = el
              }}
              className={styles.navLink}
              onClick={() => onJumpTo(item.progress)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className={styles.headerCta}
          onClick={() => onJumpTo(SCENES.finale.jump)}
        >
          Contacts
        </button>
      </header>

      {/* Scène 1 : hint minimal (aucun texte de contenu) */}
      <div ref={scrollHintRef} className={styles.scrollHint}>
        <span>Faites défiler pour explorer</span>
        <span className={styles.scrollArrow} aria-hidden="true">
          ↓
        </span>
      </div>

      {/* Scène 2 : Vue d'ensemble héros */}
      <section ref={heroRef} className={styles.heroOverlay}>
        <p className={styles.eyebrow}>Radio haut débit VIPNET</p>
        <h1 className={styles.heroTitle}>
          NOUS VOUS <span className={styles.accent}>CONNECTONS</span>
        </h1>
        <p className={styles.heroText}>
          Vivez une expérience meilleure et unique de l&apos;internet haut
          débit, des réseaux privés d&apos;entreprise et des accès internet
          dédiés.
        </p>
        <div className={styles.btnRow}>
          <a href="#acces-internet" className={styles.btnPrimary} onClick={(e) => { e.preventDefault(); onJumpTo(SCENES.exploded.jump) }}>
            Voir +
          </a>
          <a href="#contacts" className={styles.btnGhost} onClick={(e) => { e.preventDefault(); onJumpTo(SCENES.finale.jump) }}>
            Contacts
          </a>
        </div>
      </section>

      {/* Scène 3 : Vue éclatée avec 7 étiquettes et traits de repère dynamiques */}
      <div ref={explodedWrapRef} className={styles.explodedWrap}>
        <svg className={styles.leaderSvg} aria-hidden="true">
          {EXPLODED_PARTS.map((part) => (
            <g key={part.key}>
              <path
                ref={(el) => {
                  lineRefs.current[part.key] = el
                }}
                className={styles.leaderLine}
                fill="none"
              />
              <circle
                ref={(el) => {
                  dotRefs.current[part.key] = el
                }}
                r="4"
                className={styles.leaderDot}
              />
            </g>
          ))}
        </svg>

        {EXPLODED_PARTS.map((part) => (
          <div
            key={part.key}
            ref={(el) => {
              labelRefs.current[part.key] = el
            }}
            className={styles.partLabel}
          >
            <strong className={styles.partName}>{part.label}</strong>
            <span className={styles.partDetail}>{part.detail}</span>
          </div>
        ))}

        <div ref={explodedCopyRef} className={styles.explodedCopy}>
          <p className={styles.eyebrow}>Architecture interne</p>
          <h2 className={styles.sectionTitle}>
            Interconnexion par <span className={styles.accent}>Radio</span>
          </h2>
          <p className={styles.sectionText}>
            Les solutions d&apos;interconnexion de VIPNET permettent aux clients
            d&apos;échanger rapidement et en toute sécurité des données entre
            plusieurs sites.
          </p>
        </div>
      </div>

      {/* Scène 4 : Les 4 voyants Solutions */}
      <section ref={ledsRef} className={styles.ledsOverlay}>
        <p className={styles.eyebrow}>4 profils connectés</p>
        <h2 className={styles.sectionTitle}>
          Nos <span className={styles.accent}>Solutions</span>
        </h2>
        <div className={styles.solutionList}>
          {SOLUTIONS.map((sol, idx) => (
            <a
              key={sol.id}
              href={`#${sol.id}`}
              ref={(el) => {
                solutionItemRefs.current[idx] = el
              }}
              className={styles.solutionItem}
              onClick={(e) => {
                e.preventDefault()
                const targetP = 0.57 + idx * 0.032
                onJumpTo(targetP)
              }}
            >
              <span className={styles.ledDot} aria-hidden="true" />
              <span className={styles.solIndex}>{sol.index}</span>
              <span className={styles.solMeta}>
                <strong>{sol.title}</strong>
                <small>{sol.desc}</small>
              </span>
              <span className={styles.solLink}>Lire +</span>
            </a>
          ))}
        </div>
      </section>

      {/* Scène 5 : Liaison radio sur la ville de nuit */}
      <section ref={linkRef} className={styles.linkOverlay}>
        <p className={styles.eyebrow}>Réseau multi-sites</p>
        <h2 className={styles.sectionTitle}>
          VIPCONNECT : Interconnexion par{' '}
          <span className={styles.accent}>VSAT, RADIO, Fibre Optique</span>
        </h2>
        <p className={styles.sectionText}>
          VIPNET est votre partenaire pour l&apos;interconnexion de toutes vos
          structures entre elles par des moyens et techniques adaptés à chaque
          situation donnée.
        </p>
      </section>

      {/* Scène 6 : Plan final Contactez-nous */}
      <section ref={finaleRef} className={styles.finaleOverlay}>
        <div className={styles.finaleHead}>
          <p className={styles.eyebrow}>Support 7J/7 · 24H/24</p>
          <h2 className={styles.heroTitle}>
            CONTACTEZ-<span className={styles.accent}>NOUS</span>
          </h2>
          <p className={styles.heroText}>
            Un besoin ? Une suggestion ? Un devis ? Nous sommes disponibles 7J/7
            et 24H/24
          </p>
          <div className={styles.btnRow}>
            <a
              href="tel:+2252722526200"
              className={styles.btnPrimary}
            >
              Contacts
            </a>
            <button
              type="button"
              className={styles.btnGhost}
              onClick={() => onJumpTo(0)}
            >
              Revoir la séquence ↑
            </button>
          </div>
        </div>
        <p className={styles.footerMeta}>
          Cocody 2 Plateaux, Boulevard des Martyrs · Abidjan · +225 27 22 52 62 00
        </p>
      </section>
    </div>
  )
}
