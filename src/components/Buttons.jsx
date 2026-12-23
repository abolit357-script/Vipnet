import { Link } from 'react-router-dom'
import { ArrowRight } from './Icons'
import styles from './Buttons.module.css'

export function ActionButton({
  to,
  onClick,
  type = 'button',
  variant = 'primary',
  children,
  arrow = false,
}) {
  const cls = `${styles.btn} ${styles[variant] || styles.primary}`
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight size={14} />}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls}>
        {content}
      </Link>
    )
  }
  return (
    <button type={type} className={cls} onClick={onClick}>
      {content}
    </button>
  )
}
