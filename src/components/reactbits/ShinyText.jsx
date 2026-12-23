import styles from './ShinyText.module.css'

export function ShinyText({ children, className = '' }) {
  return <span className={`${styles.shiny} ${className}`}>{children}</span>
}
