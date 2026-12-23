import { MoonIcon, SunIcon } from './Icons'
import styles from './ThemeSwitch.module.css'

export function ThemeSwitch({ theme, onToggle }) {
  const isLight = theme === 'light'
  return (
    <button
      type="button"
      className={styles.switch}
      data-mode={theme}
      onClick={onToggle}
      role="switch"
      aria-checked={isLight}
      aria-label={isLight ? 'Activer le mode nuit' : 'Activer le mode jour'}
      title={isLight ? 'Mode nuit' : 'Mode jour'}
    >
      <span className={styles.ticks} aria-hidden="true">
        {Array.from({ length: 7 }).map((_, i) => (
          <span key={i} className={styles.tick} />
        ))}
      </span>
      <span className={styles.filament} aria-hidden="true" />
      <span className={`${styles.glyph} ${styles.glyphMoon}`}>
        <MoonIcon size={11} />
      </span>
      <span className={`${styles.glyph} ${styles.glyphSun}`}>
        <SunIcon size={11} />
      </span>
      <span className={styles.knob}>
        {isLight ? <SunIcon size={12} /> : <MoonIcon size={12} />}
      </span>
    </button>
  )
}
