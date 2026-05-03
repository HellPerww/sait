"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLogoutButton({ label, pendingLabel }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleClick() {
    setPending(true);

    try {
      await fetch("/api/admin/logout", {
        method: "POST"
      });
    } finally {
      router.push("/relay");
      router.refresh();
      setPending(false);
    }
  }

  return (
    <button className="button button-secondary" type="button" onClick={handleClick} disabled={pending}>
      {pending ? pendingLabel : label}
    </button>
  );
}
