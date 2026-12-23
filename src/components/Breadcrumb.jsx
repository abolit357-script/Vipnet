import { Link } from 'react-router-dom'
import styles from './Breadcrumb.module.css'

export function Breadcrumb({ current }) {
  return (
    <nav className={styles.breadcrumb} aria-label="Fil d'Ariane">
      <Link to="/" className={styles.homeLink}>
        Accueil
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
