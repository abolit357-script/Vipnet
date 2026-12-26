import { useLanguage } from '../i18n/LanguageContext'
import { Breadcrumb } from '../components/Breadcrumb'
import { ActionButton } from '../components/Buttons'
import { TechIllustration } from '../components/TechIllustrations'
import { FoldText } from '../components/reactbits/FoldText'
import shared from './PageShared.module.css'

export function AboutPage() {
  const { aboutData, ui, lang } = useLanguage()

  return (
    <div>
      <section className={shared.pageHero}>
        <div className={shared.pageHeroInner}>
          <div>
            <Breadcrumb current={aboutData.breadcrumb} />
            <FoldText
              key={`${lang}-about`}
              text={aboutData.title}
              as="h1"
              className={shared.pageTitle}
              onScroll={false}
            />
          </div>
          <div className={shared.heroVisual}>
            <TechIllustration type={aboutData.illustration} className={shared.heroSvg} />
          </div>
        </div>
      </section>

      <section className={shared.band}>
        <div className={shared.container}>
          <div className={shared.proseStack}>
            {aboutData.paragraphs.map((p, idx) => (
              <p key={idx} className={shared.prose}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className={`${shared.band} ${shared.bandAlt}`}>
        <div className={shared.container}>
          <FoldText
            key={`${lang}-acquis`}
            text={aboutData.acquisTitle}
            as="h2"
            className={`${shared.sectionTitle} ${shared.nodeHeading}`}
          />
          <div className={shared.ruledList}>
            {aboutData.acquis.map((group) => (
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
          <FoldText
            key={`${lang}-values`}
            text={aboutData.valuesTitle}
            as="h2"
            className={`${shared.sectionTitle} ${shared.nodeHeading}`}
          />
          <div className={shared.ruledList}>
            {aboutData.values.map((val) => (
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
              <h2 className={shared.ctaTitle}>{ui.contactCtaTitle}</h2>
              <p className={shared.ctaText}>{ui.contactCtaText}</p>
            </div>
            <ActionButton to="/contacts" variant="primary" arrow>
              {ui.contactCtaBtn}
            </ActionButton>
          </div>
        </div>
      </section>
    </div>
  )
}
