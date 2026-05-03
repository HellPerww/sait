"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm({ copy }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || copy.invalid);
        return;
      }

      router.push(data.redirectTo || "/dashboard");
      router.refresh();
    } catch {
      setError(copy.unavailable);
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      {error ? <div className="error-banner">{error}</div> : null}

      <div className="field-group">
        <label htmlFor="email">{copy.email}</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder={copy.emailPlaceholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </div>

      <div className="field-group">
        <label htmlFor="password">{copy.password}</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder={copy.passwordPlaceholder}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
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
