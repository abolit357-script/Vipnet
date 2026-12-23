import { SERVICE_PAGES } from '../data/siteData'
import { Breadcrumb } from '../components/Breadcrumb'
import { ActionButton } from '../components/Buttons'
import { PlaceholderText } from '../components/PlaceholderText'
import { TechIllustration } from '../components/TechIllustrations'
import shared from './PageShared.module.css'

export function ContentPage({ path }) {
  const data = SERVICE_PAGES[path]
  if (!data) return null

  return (
    <div>
      <section className={shared.pageHero}>
        <div className={shared.pageHeroInner}>
          <div>
            <Breadcrumb current={data.breadcrumb} />
            <h1 className={shared.pageTitle}>{data.title}</h1>
          </div>
          <div className={shared.heroVisual}>
            <TechIllustration type={data.illustration} className={shared.heroSvg} />
          </div>
        </div>
      </section>

      {data.sections.map((section, idx) => {
        const isAlt = idx % 2 === 1
        return (
          <section
            key={section.heading}
            className={`${shared.band} ${isAlt ? shared.bandAlt : ''}`}
          >
            <div className={shared.container}>
              <h2 className={`${shared.sectionTitle} ${shared.nodeHeading}`}>
                {section.heading}
              </h2>

              {section.paragraphs && (
                <div className={shared.proseStack}>
                  {section.paragraphs.map((p, i) => (
                    <p key={i} className={shared.prose}>
                      <PlaceholderText text={p} />
                    </p>
                  ))}
                </div>
              )}

              {section.note && <p className={shared.noteLine}>{section.note}</p>}

              {section.subheadings &&
                section.subheadings.map((sub) => (
                  <div key={sub.title}>
                    <h3 className={shared.subheading}>{sub.title}</h3>
                    {sub.bullets && (
                      <ul className={shared.bulletList}>
                        {sub.bullets.map((b, i) => (
                          <li key={i} className={shared.bulletItem}>
                            <PlaceholderText text={b} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

              {section.bullets && (
                <ul className={shared.bulletList}>
                  {section.bullets.map((b, i) => (
                    <li key={i} className={shared.bulletItem}>
                      <PlaceholderText text={b} />
                    </li>
                  ))}
                </ul>
              )}

              {section.details && (
                <div className={shared.ruledList}>
                  {section.details.map((d) => (
                    <div key={d.title} className={shared.ruledRow}>
                      <h3 className={shared.rowTitle}>{d.title}</h3>
                      <div>
                        <p className={shared.rowBody}>
                          <PlaceholderText text={d.body} />
                        </p>
                        {d.note && <p className={shared.noteLine}>{d.note}</p>}
                        {d.bullets && (
                          <ul className={shared.bulletList}>
                            {d.bullets.map((b, i) => (
                              <li key={i} className={shared.bulletItem}>
                                <PlaceholderText text={b} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {section.closingSubheading && (
                <div>
                  <h3 className={shared.subheading}>
                    {section.closingSubheading.title}
                  </h3>
                  <ul className={shared.bulletList}>
                    {section.closingSubheading.bullets.map((b, i) => (
                      <li key={i} className={shared.bulletItem}>
                        <PlaceholderText text={b} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {section.closingParagraphs && (
                <div className={shared.proseStack} style={{ marginTop: 24 }}>
                  {section.closingParagraphs.map((p, i) => (
                    <p key={i} className={shared.prose}>
                      <PlaceholderText text={p} />
                    </p>
                  ))}
                </div>
              )}
            </div>
          </section>
        )
      })}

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
