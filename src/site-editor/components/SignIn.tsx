"use client";

import { useState } from "react";

type Props = { siteName: string; expired?: boolean; configured: boolean };

export function SignIn({ siteName, expired, configured }: Props) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState<string | null>(
    expired ? "That sign-in link has expired. Enter your email for a new one." : null
  );

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setState("sending");
    const response = await fetch("/api/site-editor/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const result = (await response.json().catch(() => ({}))) as { error?: string };
    if (response.ok) {
      setState("sent");
      setMessage(null);
    } else {
      setState("error");
      setMessage(result.error ?? "Something went wrong. Try again.");
    }
  }

  return (
    <main className="se-signin">
      <div className="se-card">
        <p className="se-eyebrow">{siteName}</p>
        <h1>Edit your website</h1>
        {!configured ? (
          <p>Editing isn&apos;t switched on for this site yet. Ask Revvit to finish the setup.</p>
        ) : state === "sent" ? (
          <p>
            Check your inbox. If <strong>{email}</strong> can edit this site, a sign-in link is on its way. It
            expires in 20 minutes.
          </p>
        ) : (
          <form onSubmit={submit}>
            <label htmlFor="se-email">Your email</label>
            <input
              id="se-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button type="submit" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Email me a sign-in link"}
            </button>
          </form>
        )}
        {message ? <p className="se-note">{message}</p> : null}
      </div>
    </main>
  );
}
