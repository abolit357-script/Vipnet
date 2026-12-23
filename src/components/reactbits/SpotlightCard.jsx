import { useRef } from 'react'
import styles from './SpotlightCard.module.css'

// Composant inspiré de React Bits : lueur douce suivant le curseur
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(255, 110, 28, 0.15)',
}) {
  const ref = useRef(null)

  const onPointerMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      className={`${styles.card} ${className}`}
      style={{ '--spot-color': spotlightColor }}
      onPointerMove={onPointerMove}
    >
      <div className={styles.inner}>{children}</div>
    </div>
  )
}
