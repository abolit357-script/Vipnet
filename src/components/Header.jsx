import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { MailIcon, MenuIcon, PhoneIcon, SocialIcon } from './Icons'
import { PlaceholderText } from './PlaceholderText'
import { SpotlightPillNav } from './uber/SpotlightPillNav'
import { LensSwitch } from './uber/LensSwitch'
import { GlassSlideBar } from './GlassSlideBar'
import styles from './Header.module.css'

export function Header({ theme, onToggleTheme }) {
  const { pathname } = useLocation()
  const { navMenu, site, lang, setLang, ui } = useLanguage()
  const [mobileOpen, setMobileOpen] = useState(false)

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
              <PlaceholderText text={site.emailPlaceholder} />
            </span>
            <a className={`${styles.topItem} tabular-nums`} href="tel:+2252722526200">
              <PhoneIcon size={13} />
              {site.phone}
            </a>
          </div>

          <div className={styles.topRight}>
            <div className={styles.langToggle} role="group" aria-label={ui.langGroup}>
              <button
                type="button"
                className={styles.langBtn}
                data-active={lang === 'EN'}
                onClick={() => setLang('EN')}
              >
                {ui.langEn}
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                className={styles.langBtn}
                data-active={lang === 'FR'}
                onClick={() => setLang('FR')}
              >
                {ui.langFr}
              </button>
            </div>

            <div className={styles.socials}>
              {site.socials.map((s) => (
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
          <Link to="/" className={styles.logoLink} aria-label={ui.homeAria}>
            <img src={logoSrc} alt="VIPNET — Solutions & Service Provider" className={styles.logoImg} />
          </Link>

          <div className={styles.navDesktop}>
            <SpotlightPillNav items={navMenu} />
          </div>

          <div className={styles.actions}>
            <LensSwitch
              theme={theme}
              onToggle={onToggleTheme}
              labelDark={ui.switchToDark}
              labelLight={ui.switchToLight}
              titleDark={ui.switchToDarkTitle}
              titleLight={ui.switchToLightTitle}
            />
            <button
              type="button"
              className={styles.menuBtn}
              aria-label={ui.openMenu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <MenuIcon size={20} />
            </button>
          </div>
        </div>
      </header>

      <GlassSlideBar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />
    </>
  )
}
