import { MoonIcon, SunIcon } from '../Icons'
import styles from './LensSwitch.module.css'

// Interrupteur thème jour / nuit en verre épuré (aucun trait interne) :
// Lune nette en mode sombre, Soleil net en mode jour.
export function LensSwitch({
  theme,
  onToggle,
  labelDark = 'Activer le mode nuit',
  labelLight = 'Activer le mode jour',
  titleDark = 'Passer en mode nuit',
  titleLight = 'Passer en mode jour',
}) {
  const isLight = theme === 'light'

  return (
    <button
      type="button"
      className={styles.switch}
      data-mode={theme}
      role="switch"
      aria-checked={isLight}
      aria-label={isLight ? labelDark : labelLight}
      title={isLight ? titleDark : titleLight}
      onClick={onToggle}
    >
      <span className={styles.glow} aria-hidden="true" />
      <span className={`${styles.trackIcon} ${styles.trackMoon}`} aria-hidden="true">
        <MoonIcon size={12} />
      </span>
      <span className={`${styles.trackIcon} ${styles.trackSun}`} aria-hidden="true">
        <SunIcon size={13} />
      </span>
      <span className={styles.knob} aria-hidden="true">
        <span className={`${styles.iconSlot} ${styles.sunSlot}`}>
          <SunIcon size={15} />
        </span>
        <span className={`${styles.iconSlot} ${styles.moonSlot}`}>
          <MoonIcon size={14} />
        </span>
      </span>
    </button>
  )
}
