import { useLanguage } from '../i18n/LanguageContext'
import { Breadcrumb } from '../components/Breadcrumb'
import { ContactForm } from '../components/ContactForm'
import { PlaceholderText } from '../components/PlaceholderText'
import { MailIcon, MapPinIcon, PhoneIcon } from '../components/Icons'
import { FoldText } from '../components/reactbits/FoldText'
import shared from './PageShared.module.css'

export function ContactsPage() {
  const { contactsData, ui, lang } = useLanguage()

  return (
    <div>
      <section className={shared.pageHero}>
        <div className={shared.pageHeroInner}>
          <div>
            <Breadcrumb current={contactsData.breadcrumb} />
            <FoldText
              key={`${lang}-contacts`}
              text={contactsData.title}
              as="h1"
              className={shared.pageTitle}
              onScroll={false}
            />
            <p className={shared.pageSubtitle}>{ui.contactsSubtitle}</p>
          </div>
        </div>
      </section>

      <section className={shared.band}>
        <div className={shared.container}>
          <div className={shared.ruledList} style={{ marginTop: 0 }}>
            <div className={shared.ruledRow}>
              <h2 className={shared.rowTitle} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <MapPinIcon size={17} />
                {ui.addressLabel}
              </h2>
              <p className={shared.rowBody}>{contactsData.address}</p>
            </div>

            <div className={shared.ruledRow}>
              <h2 className={shared.rowTitle} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <PhoneIcon size={16} />
                {ui.phoneLabel}
              </h2>
              <div className={shared.proseStack} style={{ gap: 6 }}>
                {contactsData.phones.map((phone) => (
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
                {ui.emailLabel}
              </h2>
              <div className={shared.proseStack} style={{ gap: 8 }}>
                {contactsData.emails.map((email) => (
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
          <FoldText
            key={`${lang}-contacts-form`}
            text={contactsData.formTitle}
            as="h2"
            className={`${shared.sectionTitle} ${shared.nodeHeading}`}
          />
          <div style={{ maxWidth: 740, marginTop: 26 }}>
            <ContactForm idPrefix="page-contact" />
          </div>
        </div>
      </section>
    </div>
  )
}
