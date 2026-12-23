import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_MENU, SITE } from '../data/siteData'
import {
  CloseIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  SocialIcon,
} from './Icons'
import { PlaceholderText } from './PlaceholderText'
import { SpotlightPillNav } from './uber/SpotlightPillNav'
import { LensSwitch } from './uber/LensSwitch'
import styles from './Header.module.css'

export function Header({ theme, onToggleTheme }) {
  const { pathname } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [lang, setLang] = useState('FR')

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const logoSrc = theme === 'dark' ? '/images/logo-white.png' : '/images/logo.png'

  return (
    <>
      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <div className={styles.topLeft}>
            <span className={styles.topItem}>
              <MailIcon size={13} />
              <PlaceholderText text={SITE.emailPlaceholder} />
            </span>
            <a className={`${styles.topItem} tabular-nums`} href="tel:+2252722526200">
              <PhoneIcon size={13} />
              {SITE.phone}
            </a>
          </div>

          <div className={styles.topRight}>
            <div className={styles.langToggle} role="group" aria-label="Langue">
              <button
                type="button"
                className={styles.langBtn}
                data-active={lang === 'EN'}
                onClick={() => setLang('EN')}
              >
                Anglais
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                className={styles.langBtn}
                data-active={lang === 'FR'}
                onClick={() => setLang('FR')}
              >
                Français
              </button>
            </div>

            <div className={styles.socials}>
              {SITE.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialLink}
                  aria-label={s.name}
                >
                  <SocialIcon name={s.name} size={13} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.logoLink} aria-label="VIPNET — Accueil">
            <img src={logoSrc} alt="VIPNET — Solutions & Service Provider" className={styles.logoImg} />
          </Link>

          <div className={styles.navDesktop}>
            <SpotlightPillNav items={NAV_MENU} />
          </div>

          <div className={styles.actions}>
            <LensSwitch theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              className={styles.menuBtn}
              aria-label="Ouvrir le menu"
              onClick={() => setMobileOpen(true)}
            >
              <MenuIcon size={20} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className={styles.drawer} role="dialog" aria-modal="true" aria-label="Menu mobile">
          <div className={styles.drawerHead}>
            <img src={logoSrc} alt="VIPNET" className={styles.logoImg} />
            <button
              type="button"
              className={styles.menuBtn}
              style={{ display: 'grid' }}
              aria-label="Fermer le menu"
              onClick={() => setMobileOpen(false)}
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <div className={styles.drawerList}>
            {NAV_MENU.map((item) =>
              !item.children ? (
                <Link key={item.label} to={item.to} className={styles.drawerLink}>
                  {item.label}
                </Link>
              ) : (
                <div key={item.label} className={styles.drawerGroup}>
                  <div className={styles.drawerGroupLabel}>{item.label}</div>
                  {item.children.map((c) => (
                    <Link
                      key={c.to}
                      to={c.to}
                      className={styles.drawerSubLink}
                      data-active={pathname === c.to ? 'true' : 'false'}
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              )
            )}
          </div>
        </div>
      )}
    </>
  )
}
