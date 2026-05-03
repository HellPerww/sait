"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLoginForm({ copy }) {
  const router = useRouter();
  const [form, setForm] = useState({
    username: "",
    password: "",
    secretKey: ""
  });
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || copy.invalid);
        return;
      }

      router.push("/relay");
      router.refresh();
    } catch {
      setError(copy.invalid);
    } finally {
      setPending(false);
    }
  }

  function updateField(key, value) {
    setForm((current) => ({
      ...current,
      [key]: value
    }));
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      {error ? <div className="error-banner">{error}</div> : null}

      <div className="field-group">
        <label htmlFor="admin-username">{copy.username}</label>
        <input
          id="admin-username"
          type="text"
          autoComplete="username"
          value={form.username}
          onChange={(event) => updateField("username", event.target.value)}
          required
        />
      </div>

      <div className="field-group">
        <label htmlFor="admin-password">{copy.password}</label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          value={form.password}
          onChange={(event) => updateField("password", event.target.value)}
          required
        />
      </div>

      <div className="field-group">
        <label htmlFor="admin-secret">{copy.secretKey}</label>
        <input
          id="admin-secret"
          type="password"
          autoComplete="off"
          value={form.secretKey}
          onChange={(event) => updateField("secretKey", event.target.value)}
          required
        />
      </div>

      <div className="login-actions">
        <button className="button button-primary" type="submit" disabled={pending}>
          {pending ? copy.submitting : copy.submit}
        </button>
      </div>
    </form>
  );
}
