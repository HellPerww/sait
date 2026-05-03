import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import LanguageSwitcher from "@/components/language-switcher";
import LogoutButton from "@/components/logout-button";
import { findUserByEmail, SESSION_COOKIE, verifySessionToken } from "@/lib/auth";
import { getLocalizedData } from "@/lib/i18n";
import { getSiteConfig } from "@/lib/site-config";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const session = verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);

  if (!session) {
    redirect("/login");
  }

  const user = findUserByEmail(session.email);

  if (!user) {
    redirect("/login");
  }

  const { language, dictionary } = await getLocalizedData();
  const { siteName, fallbackDownloadUrl } = getSiteConfig();
  const downloadUrl = user.downloadUrl || fallbackDownloadUrl;
  const downloadReady = Boolean(downloadUrl);

  return (
    <main className="page-shell auth-shell">
      <div className="ambient-orb one" />
      <div className="ambient-orb two" />
      <div className="ambient-orb three" />

      <div className="dashboard-layout">
        <div className="dashboard-topbar">
          <Link className="brand" href="/">
            <span className="brand-mark" />
            <span className="brand-copy">
              <strong>{siteName}</strong>
              <span>{dictionary.common.dashboardEyebrow}</span>
            </span>
          </Link>

          <div className="topbar-actions compact">
            <LanguageSwitcher currentLanguage={language} label={dictionary.languageLabel} />
            <LogoutButton
              label={dictionary.common.logout}
              pendingLabel={dictionary.common.loggingOut}
            />
          </div>
        </div>

        <div className="dashboard-grid">
          <section className="dashboard-card glass-card large">
            <span className="eyebrow">{dictionary.common.dashboardEyebrow}</span>
            <h2>{dictionary.dashboard.title}</h2>
            <p className="dashboard-copy">{dictionary.dashboard.text}</p>

            <div className="detail-list">
              <div className="detail-row">
                <span>{dictionary.dashboard.rows.user}</span>
                <strong>{user.name}</strong>
              </div>
              <div className="detail-row">
                <span>{dictionary.dashboard.rows.email}</span>
                <strong>{user.email}</strong>
              </div>
              <div className="detail-row">
                <span>{dictionary.dashboard.rows.plan}</span>
                <strong>{user.plan}</strong>
              </div>
              <div className="detail-row">
                <span>{dictionary.dashboard.rows.expiresAt}</span>
                <strong>{user.expiresAt}</strong>
              </div>
            </div>
          </section>

          <section className="dashboard-card glass-card large">
            <span className="eyebrow">{dictionary.dashboard.downloadTitle}</span>
            <div className="dashboard-kpi">
              <strong>{user.version}</strong>
              <p className="dashboard-copy">{dictionary.dashboard.downloadText}</p>
            </div>

            <div className="cta-actions">
              {downloadReady ? (
                <a className="button button-primary" href={downloadUrl} target="_blank" rel="noreferrer">
                  {dictionary.dashboard.downloadReady}
                </a>
              ) : (
                <button className="button button-secondary" type="button" disabled>
                  {dictionary.dashboard.downloadMissing}
                </button>
              )}

              <Link className="button button-secondary" href="/support">
                {dictionary.dashboard.supportButton}
              </Link>
            </div>
          </section>

          <section className="dashboard-card glass-card">
            <h3>{dictionary.dashboard.updatesTitle}</h3>
            <div className="release-list">
              {dictionary.dashboard.updatesItems.map((item, index) => (
                <div className="release-item" key={item}>
                  <strong>{index === 0 ? user.version : "Access layer"}</strong>
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section className="dashboard-card glass-card">
            <h3>{dictionary.dashboard.nextTitle}</h3>
            <p>{dictionary.dashboard.nextText}</p>
          </section>

          <section className="dashboard-card glass-card full">
            <h3>{dictionary.dashboard.navTitle}</h3>
            <div className="cta-actions">
              <Link className="button button-secondary" href="/">
                {dictionary.dashboard.backToLanding}
              </Link>
              <Link className="button button-secondary" href="/support">
                {dictionary.dashboard.openSupport}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
