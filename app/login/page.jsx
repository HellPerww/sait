import Link from "next/link";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

import LanguageSwitcher from "@/components/language-switcher";
import LoginForm from "@/components/login-form";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";
import { getLocalizedData } from "@/lib/i18n";
import { getSiteConfig } from "@/lib/site-config";

export default async function LoginPage() {
  const { language, dictionary } = await getLocalizedData();
  const { siteName } = getSiteConfig();
  const cookieStore = await cookies();
  const session = verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);

  if (session) {
    redirect("/dashboard");
  }

  const demoMode = !process.env.AUTH_USERS_JSON;

  return (
    <main className="page-shell auth-shell">
      <div className="ambient-orb one" />
      <div className="ambient-orb two" />
      <div className="ambient-orb three" />

      <div className="login-layout">
        <section className="login-panel glass-card">
          <div className="panel-toolbar">
            <span className="eyebrow">Secure login</span>
            <LanguageSwitcher currentLanguage={language} label={dictionary.languageLabel} />
          </div>
          <h1>{dictionary.login.title}</h1>
          <p className="login-copy">{dictionary.login.text}</p>

          {demoMode ? (
            <div className="hint-banner">
              {dictionary.common.demoCredentials}: <strong>demo@baduyclient.app</strong> /{" "}
              <strong>demo12345</strong>
            </div>
          ) : null}

          <LoginForm copy={dictionary.login} />

          <p className="field-hint">
            {dictionary.login.noAccess} <Link href="/support">{dictionary.login.noAccessLink}</Link>
          </p>
        </section>

        <section className="login-panel glass-card">
          <div className="surface-row">
            <div>
              <strong>{siteName}</strong>
              <span>{dictionary.common.dashboardEyebrow}</span>
            </div>
            <div className="status-pill">active</div>
          </div>

          <h3 className="support-panel-title">{dictionary.login.sideTitle}</h3>

          <div className="detail-list">
            {dictionary.login.sideRows.map((row) => (
              <div className="detail-row" key={row.label}>
                <span>{row.label}</span>
                <strong>{row.value}</strong>
              </div>
            ))}
          </div>

          <div className="cta-actions">
            <Link className="button button-secondary" href="/">
              {dictionary.common.backHome}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
