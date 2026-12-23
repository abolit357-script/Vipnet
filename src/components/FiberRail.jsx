import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import styles from './FiberRail.module.css'

// Le fil orange (fibre optique) qui se trace sur toute la hauteur de chaque page au scroll
export function FiberRail() {
  const fillRef = useRef()
  const headRef = useRef()
  const { pathname } = useLocation()

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const update = () => {
      const doc = document.documentElement
      const max = Math.max(1, doc.scrollHeight - window.innerHeight)
      const progress = prefersReduced ? 1 : Math.min(1, Math.max(0, window.scrollY / max))

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${progress})`
      }
      if (headRef.current) {
        const y = progress * window.innerHeight
        headRef.current.style.transform = `translate(-50%, ${Math.max(112, Math.min(window.innerHeight - 16, y))}px)`
        headRef.current.style.opacity = window.scrollY > 12 ? '1' : '0'
      }
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  return (
    <div className={styles.rail} aria-hidden="true">
      <div className={styles.track} />
      <div ref={fillRef} className={styles.fill} />
      <div ref={headRef} className={styles.pulseHead} />
    </div>
  )
}
