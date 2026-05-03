import LanguageSwitcher from "@/components/language-switcher";
import AdminConsole from "@/components/admin-console";
import AdminLoginForm from "@/components/admin-login-form";
import AdminLogoutButton from "@/components/admin-logout-button";
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from "@/lib/auth";
import { getLocalizedData } from "@/lib/i18n";
import { getAdminThread, listAdminThreads } from "@/lib/support-store";
import { cookies } from "next/headers";

export default async function RelayPage({ searchParams }) {
  const cookieStore = await cookies();
  const adminSession = verifyAdminSessionToken(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);
  const { language, dictionary } = await getLocalizedData();

  if (!adminSession) {
    return (
      <main className="page-shell auth-shell">
        <div className="ambient-orb one" />
        <div className="ambient-orb two" />
        <div className="ambient-orb three" />

        <div className="login-layout single-panel">
          <section className="login-panel glass-card">
            <div className="panel-toolbar">
              <span className="eyebrow">{dictionary.common.adminTitle}</span>
              <LanguageSwitcher currentLanguage={language} label={dictionary.languageLabel} />
            </div>
            <h1>{dictionary.admin.loginTitle}</h1>
            <p className="login-copy">{dictionary.admin.loginText}</p>
            <AdminLoginForm copy={dictionary.admin} />
            <p className="field-hint">{dictionary.admin.secureNote}</p>
          </section>
        </div>
      </main>
    );
  }

  const threads = await listAdminThreads();
  const params = await searchParams;
  const selectedThreadId = params?.thread || threads[0]?.id || "";
  const threadData = selectedThreadId ? await getAdminThread(selectedThreadId) : null;

  return (
    <main className="page-shell auth-shell">
      <div className="ambient-orb one" />
      <div className="ambient-orb two" />
      <div className="ambient-orb three" />

      <div className="dashboard-layout">
        <div className="dashboard-topbar">
          <div className="brand">
            <span className="brand-mark" />
            <span className="brand-copy">
              <strong>{dictionary.admin.consoleTitle}</strong>
              <span>{dictionary.common.adminTitle}</span>
            </span>
          </div>

          <div className="topbar-actions compact">
            <LanguageSwitcher currentLanguage={language} label={dictionary.languageLabel} />
            <AdminLogoutButton
              label={dictionary.common.logout}
              pendingLabel={dictionary.common.loggingOut}
            />
          </div>
        </div>

        <AdminConsole initialThreads={threads} initialThreadData={threadData} copy={dictionary.admin} />
      </div>
    </main>
  );
}
