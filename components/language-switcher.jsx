"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const OPTIONS = ["ru", "uk", "en"];

export default function LanguageSwitcher({ currentLanguage, label }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function setLanguage(language) {
    if (language === currentLanguage || pending) {
      return;
    }

    setPending(true);

    try {
      await fetch("/api/language", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ language })
      });
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="language-switcher" aria-label={label}>
      {OPTIONS.map((option) => (
        <button
          key={option}
          className={`lang-pill${option === currentLanguage ? " active" : ""}`}
          onClick={() => setLanguage(option)}
          type="button"
          disabled={pending}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
