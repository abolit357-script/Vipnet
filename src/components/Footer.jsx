import { Link } from 'react-router-dom'
import { NAV_MENU, SITE } from '../data/siteData'
import { MailIcon, MapPinIcon, PhoneIcon, SocialIcon } from './Icons'
import { PlaceholderText } from './PlaceholderText'
import styles from './Footer.module.css'

const FLAT_LINKS = NAV_MENU.flatMap((item) =>
  item.children
    ? item.children.map((c) => ({ label: c.label, to: c.to }))
    : [{ label: item.label, to: item.to }]
)

export function Footer() {
  return (
    <footer className={styles.footer} data-dark-surface="true">
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <img src="/images/logo-white.png" alt="VIPNET" className={styles.logo} />
            <h3 className={styles.heading}>À Propos</h3>
            <p className={styles.text}>{SITE.footerAbout}</p>
          </div>

          <div>
            <h3 className={styles.heading}>Le Site</h3>
            <div className={styles.linkColumns}>
              {FLAT_LINKS.map((link) => (
                <Link key={link.to} to={link.to} className={styles.footerLink}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className={styles.heading}>Nos Coordonnées</h3>
            <div className={styles.contactList}>
              <div className={styles.contactRow}>
                <span className={styles.contactIcon}>
                  <MapPinIcon size={15} />
                </span>
                <span>{SITE.address}</span>
              </div>
              <div className={styles.contactRow}>
                <span className={styles.contactIcon}>
                  <PhoneIcon size={15} />
                </span>
                <a href="tel:+2252722526200" className="tabular-nums">
                  {SITE.phoneFooter}
                </a>
              </div>
              <div className={styles.contactRow}>
                <span className={styles.contactIcon}>
                  <MailIcon size={15} />
                </span>
                <span>
                  <PlaceholderText text={SITE.emailPlaceholder} />
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>{SITE.copyright}</span>
          <div className={styles.socials}>
            {SITE.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className={styles.socialBtn}
                aria-label={s.name}
              >
                <SocialIcon name={s.name} size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
