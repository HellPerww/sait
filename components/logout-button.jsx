"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LogoutButton({ label, pendingLabel, redirectTo = "/login" }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleLogout() {
    setPending(true);

    try {
      await fetch("/api/logout", {
        method: "POST"
      });
    } finally {
      router.push(redirectTo);
      router.refresh();
      setPending(false);
    }
  }

  return (
    <button className="button button-secondary" onClick={handleLogout} disabled={pending}>
      {pending ? pendingLabel : label}
    </button>
  );
}
