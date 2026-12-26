import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import styles from './Breadcrumb.module.css'

export function Breadcrumb({ current }) {
  const { ui } = useLanguage()
  return (
    <nav className={styles.breadcrumb} aria-label={ui.breadcrumbAria}>
      <Link to="/" className={styles.homeLink}>
        {ui.homeLabel}
      </Link>
      <span className={styles.sep} aria-hidden="true">
        /
      </span>
      <span className={styles.current} aria-current="page">
        {current}
      </span>
    </nav>
  )
}
