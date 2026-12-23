import { CONTACTS_DATA } from '../data/siteData'
import { Breadcrumb } from '../components/Breadcrumb'
import { ContactForm } from '../components/ContactForm'
import { PlaceholderText } from '../components/PlaceholderText'
import { MailIcon, MapPinIcon, PhoneIcon } from '../components/Icons'
import shared from './PageShared.module.css'

export function ContactsPage() {
  return (
    <div>
      <section className={shared.pageHero}>
        <div className={shared.pageHeroInner}>
          <div>
            <Breadcrumb current={CONTACTS_DATA.breadcrumb} />
            <h1 className={shared.pageTitle}>{CONTACTS_DATA.title}</h1>
            <p className={shared.pageSubtitle}>
              Un besoin ? Une suggestion ? Un devis ? Nous sommes disponibles 7J/7 et 24H/24
            </p>
          </div>
        </div>
      </section>

      <section className={shared.band}>
        <div className={shared.container}>
          <div className={shared.ruledList} style={{ marginTop: 0 }}>
            <div className={shared.ruledRow}>
              <h2 className={shared.rowTitle} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <MapPinIcon size={17} />
                Adresse
              </h2>
              <p className={shared.rowBody}>{CONTACTS_DATA.address}</p>
            </div>

            <div className={shared.ruledRow}>
              <h2 className={shared.rowTitle} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <PhoneIcon size={16} />
                Téléphone
              </h2>
              <div className={shared.proseStack} style={{ gap: 6 }}>
                {CONTACTS_DATA.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className={`${shared.rowBody} tabular-nums`}
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <div className={shared.ruledRow}>
              <h2 className={shared.rowTitle} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <MailIcon size={16} />
                E-mail
              </h2>
              <div className={shared.proseStack} style={{ gap: 8 }}>
                {CONTACTS_DATA.emails.map((email) => (
                  <p key={email} className={shared.rowBody}>
                    <PlaceholderText text={email} />
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${shared.band} ${shared.bandAlt}`}>
        <div className={shared.container}>
          <h2 className={`${shared.sectionTitle} ${shared.nodeHeading}`}>
            {CONTACTS_DATA.formTitle}
          </h2>
          <div style={{ maxWidth: 740, marginTop: 26 }}>
            <ContactForm idPrefix="page-contact" submitLabel="Envoyer le message" />
          </div>
        </div>
      </section>
    </div>
  )
}
