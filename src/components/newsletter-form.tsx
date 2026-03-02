"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setLoading(true);

    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const payload = (await response.json()) as { message?: string };

    if (!response.ok) {
      setStatus(payload.message ?? "Unable to subscribe.");
      setLoading(false);
      return;
    }

    setStatus("Subscribed successfully.");
    setEmail("");
    setLoading(false);
  }

  return (
    <form onSubmit={onSubmit} className="newsletter">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your business email"
      />
      <button className="btn btn-primary" type="submit" disabled={loading}>
        {loading ? "Please wait..." : "Subscribe"}
      </button>
      {status ? <p>{status}</p> : null}
    </form>
  );
}
