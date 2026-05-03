import Image from "next/image";
import Link from "next/link";

import LanguageSwitcher from "@/components/language-switcher";
import Reveal from "@/components/reveal";
import { getLocalizedData } from "@/lib/i18n";
import { getSiteConfig } from "@/lib/site-config";

const featureIcons = ["/icon-lens.svg", "/icon-flow.svg", "/icon-vault.svg"];

export default async function HomePage() {
  const { language, dictionary } = await getLocalizedData();
  const { siteName, plans, supportPath } = getSiteConfig();
  const home = dictionary.home;

  return (
    <main className="page-shell">
      <div className="ambient-orb one" />
      <div className="ambient-orb two" />
      <div className="ambient-orb three" />

      <header className="topbar">
        <div className="site-container">
          <div className="topbar-inner">
            <Link className="brand" href="/">
              <span className="brand-mark" />
              <span className="brand-copy">
                <strong>{siteName}</strong>
                <span>{dictionary.common.siteEyebrow}</span>
              </span>
            </Link>

            <nav className="topbar-nav">
              <a href="#features">{dictionary.nav.features}</a>
              <a href="#pricing">{dictionary.nav.pricing}</a>
              <a href="#support">{dictionary.nav.support}</a>
              <a href="#faq">{dictionary.nav.faq}</a>
            </nav>

            <div className="topbar-actions">
              <LanguageSwitcher currentLanguage={language} label={dictionary.languageLabel} />
              <Link className="button button-secondary" href="/login">
                {dictionary.nav.login}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="site-container hero">
          <Reveal>
            <div>
              <span className="eyebrow">{dictionary.common.siteEyebrow}</span>
              <h1>{home.heroTitle}</h1>
              <p className="hero-copy">{home.heroText}</p>

              <div className="hero-actions">
                <a className="button button-primary" href="#pricing">
                  {home.heroPrimary}
                </a>
                <Link className="button button-secondary" href="/login">
                  {home.heroSecondary}
                </Link>
              </div>

              <p className="hero-note">{home.heroNote}</p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass-card hero-panel">
              <div className="hero-panel-frame">
                <div className="surface-row">
                  <div>
                    <strong>{home.heroPanelTitle}</strong>
                    <span>{home.heroPanelText}</span>
                  </div>
                  <div className="status-pill">{dictionary.common.live}</div>
                </div>

                <div className="hero-visual-stage">
                  <Image
                    src="/hero-glass.svg"
                    alt="Glass artwork"
                    width={900}
                    height={760}
                    className="hero-illustration"
                    priority
                  />

                  <div className="floating-chip chip-one">
                    <span className="chip-label">ux</span>
                    <strong>smooth flow</strong>
                  </div>

                  <div className="floating-chip chip-two">
                    <span className="chip-label">support</span>
                    <strong>{dictionary.common.supportLive}</strong>
                  </div>
                </div>

                <div className="hero-grid">
                  {home.signals.map((signal) => (
                    <div className="mini-card" key={signal.label}>
                      <span className="kpi-label">{signal.label}</span>
                      <strong className="kpi-value">{signal.value}</strong>
                      <span className="muted-line">{signal.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="features">
        <div className="site-container">
          <Reveal className="section-header">
            <div className="section-heading">
              <h2>{home.featuresTitle}</h2>
            </div>
            <p className="section-copy">{home.featuresText}</p>
          </Reveal>

          <div className="feature-grid">
            {home.features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 90}>
                <article className="feature-card">
                  <div className="icon-bubble">
                    <Image src={featureIcons[index]} alt="" width={52} height={52} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-container showcase-layout">
          <Reveal className="glass-card showcase-card">
            <div className="showcase-visual">
              <Image
                src="/cabinet-preview.svg"
                alt="Private cabinet preview"
                width={1200}
                height={880}
                className="showcase-image"
              />
            </div>
          </Reveal>

          <Reveal delay={120} className="showcase-copy">
            <div className="section-heading">
              <h2>{home.showcaseTitle}</h2>
            </div>
            <p className="section-copy">{home.showcaseText}</p>

            <div className="stack-list">
              {home.showcaseItems.map((item) => (
                <div className="stack-item" key={item.title}>
                  <strong>{item.title}</strong>
                  {item.text}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="pricing">
        <div className="site-container">
          <Reveal className="section-header">
            <div className="section-heading">
              <h2>{home.pricingTitle}</h2>
            </div>
            <p className="pricing-copy">{home.pricingText}</p>
          </Reveal>

          <div className="plan-grid">
            {plans.map((plan, index) => {
              const label = home.planNames[plan.id];
              const description = home.pricingDescriptions[plan.id];
              const features = home.pricingFeatures[plan.id];
              const buyReady = Boolean(plan.buyUrl);

              return (
                <Reveal key={plan.id} delay={index * 90}>
                  <article className={`pricing-panel glass-card plan-card${plan.featured ? " featured" : ""}`}>
                    <div className="plan-topline">
                      <span className="price-chip">{home.pricingBadges[plan.id]}</span>
                      {plan.featured ? <span className="featured-chip">{home.pricingFeatured}</span> : null}
                    </div>

                    <h3 className="plan-title">{label}</h3>
                    <div className="price-value">
                      {plan.price} <span>/ access</span>
                    </div>
                    <p className="pricing-copy">{description}</p>

                    <div className="pricing-list">
                      {features.map((feature) => (
                        <div key={feature}>{feature}</div>
                      ))}
                    </div>

                    <div className="cta-actions">
                      {buyReady ? (
                        <a className="button button-primary" href={plan.buyUrl} target="_blank" rel="noreferrer">
                          {home.pricingButton} {label.toLowerCase()}
                        </a>
                      ) : (
                        <button className="button button-secondary" type="button" disabled>
                          {dictionary.common.noLinkYet}
                        </button>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {plans.every((plan) => !plan.buyUrl) ? (
            <Reveal className="missing-note" delay={160}>
              <strong>{home.pricingMissingTitle}</strong>
              <span>{home.pricingMissingText}</span>
            </Reveal>
          ) : null}
        </div>
      </section>

      <section className="section">
        <div className="site-container">
          <Reveal className="section-header">
            <div className="section-heading">
              <h2>{home.previewTitle}</h2>
            </div>
            <p className="section-copy">{home.previewText}</p>
          </Reveal>

          <div className="preview-stack">
            <Reveal delay={40}>
              <article className="preview-card">
                <div className="inline-visual">
                  <Image src="/glass-signal.svg" alt="" width={1200} height={520} className="inline-image" />
                </div>
                <h3>{home.previewCards[0].title}</h3>
                <p className="preview-line">{home.previewCards[0].text}</p>
                <div className="detail-list">
                  <div className="detail-row">
                    <span>{home.previewRows.plan}</span>
                    <strong>{home.planNames["1-year"]}</strong>
                  </div>
                  <div className="detail-row">
                    <span>{home.previewRows.build}</span>
                    <strong>v1.0.0</strong>
                  </div>
                  <div className="detail-row">
                    <span>{home.previewRows.status}</span>
                    <strong>Active</strong>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={120}>
              <article className="preview-card">
                <h3>{home.previewCards[1].title}</h3>
                <p className="preview-line">{home.previewCards[1].text}</p>
                <div className="release-list">
                  <div className="release-item">
                    <strong>{dictionary.common.supportLive}</strong>
                    {home.supportText}
                  </div>
                  <div className="release-item">
                    <strong>BaduyClient</strong>
                    Private access, support, and cabinet delivery are already connected together.
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="support">
        <div className="site-container">
          <Reveal className="glass-card cta-panel">
            <div className="section-heading">
              <h2>{home.supportTitle}</h2>
            </div>
            <p className="section-copy">{home.supportText}</p>
            <div className="stack-list">
              {home.supportItems.map((item) => (
                <div className="stack-item" key={item}>
                  {item}
                </div>
              ))}
            </div>
            <div className="cta-actions">
              <Link className="button button-primary" href="/support">
                {dictionary.common.supportCenter}
              </Link>
              <Link className="button button-secondary" href="/login">
                {home.ctaSecondary}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="site-container">
          <Reveal className="section-header">
            <div className="section-heading">
              <h2>{home.faqTitle}</h2>
            </div>
          </Reveal>

          <div className="faq-grid">
            {home.faqs.map((item, index) => (
              <Reveal key={item.title} delay={index * 90}>
                <article className="faq-card">
                  <h3>{item.title}</h3>
                  <p className="faq-answer">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-container">
          <Reveal className="glass-card cta-panel">
            <div className="section-heading">
              <h2>{home.ctaTitle}</h2>
            </div>
            <p className="section-copy">{home.ctaText}</p>
            <div className="cta-actions">
              <a className="button button-primary" href="#pricing">
                {home.ctaPrimary}
              </a>
              <Link className="button button-secondary" href={supportPath}>
                {dictionary.nav.support}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="footer-note">
        <div className="site-container">
          {siteName} · {home.footer}
        </div>
      </footer>
    </main>
  );
}
