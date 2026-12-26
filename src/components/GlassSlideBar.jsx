import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { ChevronDown, CloseIcon, PhoneIcon } from './Icons'
import { LensSwitch } from './uber/LensSwitch'
import styles from './GlassSlideBar.module.css'

// Slide bar en verre dépoli animé (remplace le tiroir plein écran blanc de la capture 4)
export function GlassSlideBar({ open, onClose, theme, onToggleTheme }) {
  const { pathname } = useLocation()
  const { navMenu, site, lang, setLang, ui } = useLanguage()
  const [expanded, setExpanded] = useState(() => {
    const match = navMenu.find((item) => item.children?.some((c) => c.to === pathname))
    return match ? match.label : navMenu.find((item) => item.children)?.label || null
  })

  // Verrouille le scroll du fond tant que le panneau est ouvert
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  // Garde l'accordéon pertinent ouvert si on change de page
  useEffect(() => {
    const match = navMenu.find((item) => item.children?.some((c) => c.to === pathname))
    if (match) setExpanded(match.label)
  }, [pathname, navMenu])

  const logoSrc = theme === 'dark' ? '/images/logo-white.png' : '/images/logo.png'

  return (
    <div
      className={styles.root}
      data-open={open ? 'true' : 'false'}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label={ui.menuTitle}
    >
      <div className={styles.backdrop} onClick={onClose} />

      <aside className={styles.panel}>
        <div className={styles.panelSheen} aria-hidden="true" />
        <div className={styles.panelSheenOrange} aria-hidden="true" />

        <div className={styles.head}>
          <Link to="/" onClick={onClose} aria-label={ui.homeAria}>
            <img src={logoSrc} alt="VIPNET" className={styles.logo} />
          </Link>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label={ui.closeMenu}
            tabIndex={open ? 0 : -1}
          >
            <CloseIcon size={19} />
          </button>
        </div>

        <nav className={styles.body} aria-label={ui.navAria}>
          {navMenu.map((item, idx) => {
            const delayStyle = { '--item-delay': `${open ? 60 + idx * 45 : 0}ms` }

            if (!item.children) {
              const active = pathname === item.to
              return (
                <div key={item.to} className={styles.staggerItem} style={delayStyle}>
                  <Link
                    to={item.to}
                    className={styles.navLink}
                    data-active={active ? 'true' : 'false'}
                    onClick={onClose}
                    tabIndex={open ? 0 : -1}
                  >
                    <span>{item.label}</span>
                    <span className={styles.navLinkDot} aria-hidden="true" />
                  </Link>
                </div>
              )
            }

            const isGroupActive = item.children.some((c) => c.to === pathname)
            const isOpen = expanded === item.label

            return (
              <div key={item.label} className={styles.staggerItem} style={delayStyle}>
                <div className={styles.group} data-open={isOpen ? 'true' : 'false'}>
                  <button
                    type="button"
                    className={styles.groupBtn}
                    data-active={isGroupActive ? 'true' : 'false'}
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? null : item.label)}
                    tabIndex={open ? 0 : -1}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={15} className={styles.chevron} />
                  </button>

                  <div className={styles.accordion}>
                    <div className={styles.accordionInner}>
                      <div className={styles.subList}>
                        {item.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            className={styles.subLink}
                            data-active={pathname === child.to ? 'true' : 'false'}
                            onClick={onClose}
                            tabIndex={open && isOpen ? 0 : -1}
                          >
                            <span className={styles.subLinkBullet} aria-hidden="true" />
                            <span>{child.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </nav>

        <div className={styles.foot}>
          <div className={styles.footRow}>
            <div className={styles.langPills} role="group" aria-label={ui.langGroup}>
              <button
                type="button"
                className={styles.langBtn}
                data-active={lang === 'FR'}
                onClick={() => setLang('FR')}
                tabIndex={open ? 0 : -1}
              >
                FR
              </button>
              <button
                type="button"
                className={styles.langBtn}
                data-active={lang === 'EN'}
                onClick={() => setLang('EN')}
                tabIndex={open ? 0 : -1}
              >
                EN
              </button>
            </div>

            <LensSwitch
              theme={theme}
              onToggle={onToggleTheme}
              labelDark={ui.switchToDark}
              labelLight={ui.switchToLight}
              titleDark={ui.switchToDarkTitle}
              titleLight={ui.switchToLightTitle}
            />
          </div>

          <a
            href="tel:+2252722526200"
            className={`${styles.phoneLink} tabular-nums`}
            tabIndex={open ? 0 : -1}
          >
            <PhoneIcon size={14} />
            <span>{site.phone}</span>
          </a>
        </div>
      </aside>
    </div>
  )
}
