import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { ActionButton } from '../components/Buttons'
import { HeroSceneSlot } from '../components/HeroSceneSlot'
import { TechIllustration } from '../components/TechIllustrations'
import { ContactForm } from '../components/ContactForm'
import { ArrowRight } from '../components/Icons'
import { FerrofluidButton } from '../components/uber/FerrofluidButton'
import { AnimatedContent } from '../components/reactbits/AnimatedContent'
import { FoldText } from '../components/reactbits/FoldText'
import { SpotlightCard } from '../components/reactbits/SpotlightCard'
import { CountUp } from '../components/reactbits/CountUp'
import { ShinyText } from '../components/reactbits/ShinyText'
import shared from './PageShared.module.css'
import styles from './HomePage.module.css'

export function HomePage() {
  const { homeData, ui, lang } = useLanguage()
  const [msgIndex, setMsgIndex] = useState(0)
  const current = homeData.messages[msgIndex] || homeData.messages[0]
  const primaryBtn = current.buttons[0]
  const secondaryBtn = current.buttons[1]

  return (
    <div>
      {/* Scène d'ouverture légère (CSS pur, sans canvas de fond lourd) + Fold Text interactif */}
      <section className={styles.hero} data-dark-surface="true">
        <div className={styles.heroInner}>
          <div className={styles.messagePanel}>
            <div className={styles.metaPill}>
              <span className={styles.liveDot} aria-hidden="true" />
              <ShinyText>{ui.heroBadge}</ShinyText>
            </div>

            <FoldText
              key={`${lang}-${current.id}`}
              text={current.title}
              lines={current.lines}
              as="h1"
              className={styles.heroTitle}
              onScroll={false}
              stagger={110}
              duration={800}
            />

            <AnimatedContent key={`${lang}-${current.id}-body`} distance={22} delay={0.14} duration={0.68}>
              <p className={styles.heroBody}>{current.body}</p>
            </AnimatedContent>

            <div className={styles.heroActions}>
              {primaryBtn && (
                <FerrofluidButton to={primaryBtn.to} isDark>
                  {primaryBtn.label}
                </FerrofluidButton>
              )}
              {secondaryBtn && (
                <ActionButton to={secondaryBtn.to} variant="ghostOnDark">
                  {secondaryBtn.label}
                </ActionButton>
              )}
            </div>

            <div className={styles.stepTabs} role="tablist" aria-label={ui.messagesTabAria}>
              {homeData.messages.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={i === msgIndex}
                  className={styles.stepBtn}
                  data-active={i === msgIndex ? 'true' : 'false'}
                  onClick={() => setMsgIndex(i)}
                >
                  {`0${i + 1}`}
                </button>
              ))}
            </div>
          </div>

          <div>
            <HeroSceneSlot activeIndex={msgIndex} />
          </div>
        </div>
      </section>

      {/* VIPNET possède plus de 20 ans d'existence */}
      <section className={`${shared.band} ${shared.bandAlt}`}>
        <div className={shared.container}>
          <div className={styles.splitGrid}>
            <div>
              <FoldText
                key={`${lang}-history`}
                text={homeData.history.title}
                as="h2"
                className={`${shared.sectionTitle} ${shared.nodeHeading}`}
              />
              <AnimatedContent distance={32} delay={0.08}>
                <p className={shared.prose}>{homeData.history.body}</p>
                <div style={{ marginTop: 28 }}>
                  <ActionButton to={homeData.history.cta.to} variant="ink" arrow>
                    {homeData.history.cta.label}
                  </ActionButton>
                </div>
              </AnimatedContent>
            </div>

            <AnimatedContent distance={36} delay={0.16} scale={0.95}>
              <div className={styles.visualFrame}>
                <TechIllustration type="cables" className={styles.historySvg} />
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Nos produits et services — Bento SpotlightCards */}
      <section className={shared.band}>
        <div className={shared.container}>
          <FoldText
            key={`${lang}-products`}
            text={homeData.products.title}
            as="h2"
            className={`${shared.sectionTitle} ${shared.nodeHeading}`}
          />
          <AnimatedContent distance={26} delay={0.06}>
            <p className={shared.prose}>{homeData.products.intro}</p>
          </AnimatedContent>

          <div className={styles.bentoGrid}>
            {homeData.products.items.map((item, idx) => (
              <AnimatedContent key={`${lang}-${item.to}`} distance={42} delay={idx * 0.08} duration={0.78}>
                <SpotlightCard className={styles.bentoCard}>
                  <TechIllustration type={item.illustration} className={styles.bentoSvg} />
                  <h3 className={styles.bentoTitle}>{item.title}</h3>
                  <p className={styles.bentoBody}>{item.body}</p>
                  <Link to={item.to} className={styles.cardLink}>
                    <span>{ui.seeMore}</span>
                    <ArrowRight size={14} />
                  </Link>
                </SpotlightCard>
              </AnimatedContent>
            ))}
          </div>

          <AnimatedContent distance={24} delay={0.14}>
            <div className={styles.moreLinks}>
              {homeData.products.extraLinks.map((link) => (
                <Link key={link.to} to={link.to} className={styles.textLink}>
                  <span>{link.label}</span>
                  <ArrowRight size={13} />
                </Link>
              ))}
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Chiffres clés — Compteurs React Bits */}
      <section className={`${shared.band} ${shared.bandDark}`}>
        <div className={shared.container}>
          <div className={styles.figuresGrid}>
            {homeData.figures.map((fig, idx) => (
              <AnimatedContent key={`${lang}-${fig.value}`} distance={32} delay={idx * 0.08} className={styles.figureItem}>
                <CountUp to={fig.value} className={styles.figureNum} />
                <p className={styles.figureLabel}>{fig.label}</p>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>

      {/* Web Hosting */}
      <section className={`${shared.band} ${shared.bandAlt}`}>
        <div className={shared.container}>
          <div className={styles.splitGrid}>
            <div>
              <FoldText
                key={`${lang}-hosting`}
                text={homeData.hosting.title}
                as="h2"
                className={`${shared.sectionTitle} ${shared.nodeHeading}`}
              />
              <AnimatedContent distance={30} delay={0.08}>
                <p className={shared.prose}>{homeData.hosting.body}</p>
                <div style={{ marginTop: 28 }}>
                  <ActionButton to={homeData.hosting.cta.to} variant="ink" arrow>
                    {homeData.hosting.cta.label}
                  </ActionButton>
                </div>
              </AnimatedContent>
            </div>

            <AnimatedContent distance={36} delay={0.15} scale={0.95}>
              <div className={styles.visualFrame}>
                <TechIllustration type="hosting" className={styles.historySvg} />
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Nos Solutions — Bento 2×2 avec SpotlightCards */}
      <section className={shared.band}>
        <div className={shared.container}>
          <FoldText
            key={`${lang}-solutions`}
            text={homeData.solutions.title}
            as="h2"
            className={`${shared.sectionTitle} ${shared.nodeHeading}`}
          />
          <AnimatedContent distance={26} delay={0.06}>
            <p className={shared.prose}>{homeData.solutions.intro}</p>
          </AnimatedContent>

          <div className={styles.solutionsGrid}>
            {homeData.solutions.items.map((sol, idx) => (
              <AnimatedContent key={`${lang}-${sol.to}`} distance={44} delay={idx * 0.08} duration={0.8}>
                <SpotlightCard className={styles.solutionCard}>
                  <div className={styles.solutionTop}>
                    <h3 className={styles.solutionTitle}>{sol.title}</h3>
                    <TechIllustration type={sol.illustration} className={styles.solutionSvg} />
                  </div>
                  <p className={styles.bentoBody}>{sol.body}</p>
                  <Link to={sol.to} className={styles.cardLink}>
                    <span>{ui.readMore}</span>
                    <ArrowRight size={14} />
                  </Link>
                </SpotlightCard>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire de contact */}
      <section className={`${shared.band} ${shared.bandAlt}`}>
        <div className={shared.container}>
          <div className={styles.formWrap}>
            <FoldText
              key={`${lang}-form`}
              text={homeData.contactFormTitle}
              as="h2"
              className={`${shared.sectionTitle} ${shared.nodeHeading}`}
            />
            <AnimatedContent distance={34} delay={0.1}>
              <div style={{ marginTop: 28 }}>
                <ContactForm idPrefix="home-contact" />
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>
    </div>
  )
}
