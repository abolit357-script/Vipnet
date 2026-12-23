import { ABOUT_DATA } from '../data/siteData'
import { Breadcrumb } from '../components/Breadcrumb'
import { ActionButton } from '../components/Buttons'
import { TechIllustration } from '../components/TechIllustrations'
import shared from './PageShared.module.css'

export function AboutPage() {
  return (
    <div>
      <section className={shared.pageHero}>
        <div className={shared.pageHeroInner}>
          <div>
            <Breadcrumb current={ABOUT_DATA.breadcrumb} />
            <h1 className={shared.pageTitle}>{ABOUT_DATA.title}</h1>
          </div>
          <div className={shared.heroVisual}>
            <TechIllustration type={ABOUT_DATA.illustration} className={shared.heroSvg} />
          </div>
        </div>
      </section>

      <section className={shared.band}>
        <div className={shared.container}>
          <div className={shared.proseStack}>
            {ABOUT_DATA.paragraphs.map((p, idx) => (
              <p key={idx} className={shared.prose}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className={`${shared.band} ${shared.bandAlt}`}>
        <div className={shared.container}>
          <h2 className={`${shared.sectionTitle} ${shared.nodeHeading}`}>
            {ABOUT_DATA.acquisTitle}
          </h2>
          <div className={shared.ruledList}>
            {ABOUT_DATA.acquis.map((group) => (
              <div key={group.title} className={shared.ruledRow}>
                <h3 className={shared.rowTitle}>{group.title}</h3>
                <ul className={shared.bulletList} style={{ marginTop: 0 }}>
                  {group.items.map((item, i) => (
                    <li key={i} className={shared.bulletItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={shared.band}>
        <div className={shared.container}>
          <h2 className={`${shared.sectionTitle} ${shared.nodeHeading}`}>
            {ABOUT_DATA.valuesTitle}
          </h2>
          <div className={shared.ruledList}>
            {ABOUT_DATA.values.map((val) => (
              <div key={val.title} className={shared.ruledRow}>
                <h3 className={shared.rowTitle}>{val.title}</h3>
                <p className={shared.rowBody}>{val.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${shared.band} ${shared.bandDark}`}>
        <div className={shared.container}>
          <div className={shared.ctaBanner}>
            <div>
              <h2 className={shared.ctaTitle}>CONTACTEZ-NOUS</h2>
              <p className={shared.ctaText}>
                Un besoin ? Une suggestion ? Un devis ? Nous sommes disponibles 7J/7 et 24H/24
              </p>
            </div>
            <ActionButton to="/contacts" variant="primary" arrow>
              Contacts
            </ActionButton>
          </div>
        </div>
      </section>
    </div>
  )
}
