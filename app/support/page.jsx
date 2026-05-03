import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import LanguageSwitcher from "@/components/language-switcher";
import LogoutButton from "@/components/logout-button";
import SupportChat from "@/components/support-chat";
import { findUserByEmail, SESSION_COOKIE, verifySessionToken } from "@/lib/auth";
import { getLocalizedData } from "@/lib/i18n";
import { getSiteConfig } from "@/lib/site-config";
import { getSupportMode, getUserSupportThread } from "@/lib/support-store";

export default async function SupportPage() {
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
  const { siteName } = getSiteConfig();
  const supportData = await getUserSupportThread(user.email, language);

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
              <span>{dictionary.common.supportCenter}</span>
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

        <div className="dashboard-grid support-layout">
          <section className="dashboard-card glass-card large">
            <span className="eyebrow">{dictionary.common.supportCenter}</span>
            <h2>{dictionary.support.title}</h2>
            <p className="dashboard-copy">{dictionary.support.text}</p>
            <div className="detail-list">
              <div className="detail-row">
                <span>Mode</span>
                <strong>{getSupportMode()}</strong>
              </div>
              <div className="detail-row">
                <span>User</span>
                <strong>{user.name}</strong>
              </div>
              <div className="detail-row">
                <span>Email</span>
                <strong>{user.email}</strong>
              </div>
            </div>
            <p className="field-hint">{dictionary.support.responseHint}</p>
          </section>

          <section className="dashboard-card glass-card support-chat-panel">
            <SupportChat initialData={supportData} copy={dictionary.support} endpoint="/api/support/thread" />
          </section>
        </div>
      </div>
    </main>
  );
}
