import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HOME_DATA } from '../data/siteData'
import { ActionButton } from '../components/Buttons'
import { HeroSceneSlot } from '../components/HeroSceneSlot'
import { TechIllustration } from '../components/TechIllustrations'
import { ContactForm } from '../components/ContactForm'
import { ArrowRight } from '../components/Icons'
import { FerrofluidButton } from '../components/uber/FerrofluidButton'
import { AnimatedContent } from '../components/reactbits/AnimatedContent'
import { SplitText } from '../components/reactbits/SplitText'
import { SpotlightCard } from '../components/reactbits/SpotlightCard'
import { CountUp } from '../components/reactbits/CountUp'
import { ShinyText } from '../components/reactbits/ShinyText'
import shared from './PageShared.module.css'
import styles from './HomePage.module.css'

export function HomePage({ theme = 'light' }) {
  const [msgIndex, setMsgIndex] = useState(0)
  const current = HOME_DATA.messages[msgIndex]
  const isDark = theme === 'dark'
  const primaryBtn = current.buttons[0]
  const secondaryBtn = current.buttons[1]

  return (
    <div>
      {/* Scène d'ouverture architecturale — Spotlight Nav + Ferrofluid CTA + HeroSceneSlot */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.messagePanel}>
            <div className={styles.metaPill}>
              <span className={styles.liveDot} aria-hidden="true" />
              <ShinyText>VIPNET · Abidjan</ShinyText>
            </div>

            <SplitText
              key={current.id}
              text={current.title}
              as="h1"
              className={styles.heroTitle}
              onScroll={false}
              stagger={0.04}
            />

            <AnimatedContent key={`${current.id}-body`} distance={22} delay={0.12} duration={0.65}>
              <p className={styles.heroBody}>{current.body}</p>
            </AnimatedContent>

            <div className={styles.heroActions}>
              {primaryBtn && (
                <FerrofluidButton to={primaryBtn.to} isDark={isDark}>
                  {primaryBtn.label}
                </FerrofluidButton>
              )}
              {secondaryBtn && (
                <ActionButton to={secondaryBtn.to} variant="ghost">
                  {secondaryBtn.label}
                </ActionButton>
              )}
            </div>

            <div className={styles.stepTabs} role="tablist" aria-label="Messages d'accueil">
              {HOME_DATA.messages.map((m, i) => (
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

          <AnimatedContent distance={34} delay={0.18} duration={0.85} scale={0.96}>
            <HeroSceneSlot activeIndex={msgIndex} />
          </AnimatedContent>
        </div>
      </section>

      {/* VIPNET possède plus de 20 ans d'existence */}
      <section className={`${shared.band} ${shared.bandAlt}`}>
        <div className={shared.container}>
          <div className={styles.splitGrid}>
            <div>
              <SplitText
                text={HOME_DATA.history.title}
                as="h2"
                className={`${shared.sectionTitle} ${shared.nodeHeading}`}
              />
              <AnimatedContent distance={32} delay={0.08}>
                <p className={shared.prose}>{HOME_DATA.history.body}</p>
                <div style={{ marginTop: 28 }}>
                  <ActionButton to={HOME_DATA.history.cta.to} variant="ink" arrow>
                    {HOME_DATA.history.cta.label}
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
          <SplitText
            text={HOME_DATA.products.title}
            as="h2"
            className={`${shared.sectionTitle} ${shared.nodeHeading}`}
          />
          <AnimatedContent distance={26} delay={0.06}>
            <p className={shared.prose}>{HOME_DATA.products.intro}</p>
          </AnimatedContent>

          <div className={styles.bentoGrid}>
            {HOME_DATA.products.items.map((item, idx) => (
              <AnimatedContent key={item.title} distance={42} delay={idx * 0.08} duration={0.78}>
                <SpotlightCard className={styles.bentoCard}>
                  <TechIllustration type={item.illustration} className={styles.bentoSvg} />
                  <h3 className={styles.bentoTitle}>{item.title}</h3>
                  <p className={styles.bentoBody}>{item.body}</p>
                  <Link to={item.to} className={styles.cardLink}>
                    <span>Voir +</span>
                    <ArrowRight size={14} />
                  </Link>
                </SpotlightCard>
              </AnimatedContent>
            ))}
          </div>

          <AnimatedContent distance={24} delay={0.14}>
            <div className={styles.moreLinks}>
              {HOME_DATA.products.extraLinks.map((link) => (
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
            {HOME_DATA.figures.map((fig, idx) => (
              <AnimatedContent key={fig.label} distance={32} delay={idx * 0.08} className={styles.figureItem}>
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
              <SplitText
                text={HOME_DATA.hosting.title}
                as="h2"
                className={`${shared.sectionTitle} ${shared.nodeHeading}`}
              />
              <AnimatedContent distance={30} delay={0.08}>
                <p className={shared.prose}>{HOME_DATA.hosting.body}</p>
                <div style={{ marginTop: 28 }}>
                  <ActionButton to={HOME_DATA.hosting.cta.to} variant="ink" arrow>
                    {HOME_DATA.hosting.cta.label}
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
          <SplitText
            text={HOME_DATA.solutions.title}
            as="h2"
            className={`${shared.sectionTitle} ${shared.nodeHeading}`}
          />
          <AnimatedContent distance={26} delay={0.06}>
            <p className={shared.prose}>{HOME_DATA.solutions.intro}</p>
          </AnimatedContent>

          <div className={styles.solutionsGrid}>
            {HOME_DATA.solutions.items.map((sol, idx) => (
              <AnimatedContent key={sol.title} distance={44} delay={idx * 0.08} duration={0.8}>
                <SpotlightCard className={styles.solutionCard}>
                  <div className={styles.solutionTop}>
                    <h3 className={styles.solutionTitle}>{sol.title}</h3>
                    <TechIllustration type={sol.illustration} className={styles.solutionSvg} />
                  </div>
                  <p className={styles.bentoBody}>{sol.body}</p>
                  <Link to={sol.to} className={styles.cardLink}>
                    <span>Lire +</span>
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
            <SplitText
              text={HOME_DATA.contactFormTitle}
              as="h2"
              className={`${shared.sectionTitle} ${shared.nodeHeading}`}
            />
            <AnimatedContent distance={34} delay={0.1}>
              <div style={{ marginTop: 28 }}>
                <ContactForm idPrefix="home-contact" submitLabel="Envoyer le message" />
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>
    </div>
  )
}
