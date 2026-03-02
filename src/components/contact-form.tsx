"use client";

import { FormEvent, useState } from "react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  website: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "Website + Content",
  budget: "INR 50k - 1L",
  message: "",
  website: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setLoading(true);

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const payload = (await response.json()) as { message?: string };

    if (!response.ok) {
      setStatus(payload.message ?? "Failed to send request. Try again.");
      setLoading(false);
      return;
    }

    setStatus("Request sent. We will contact you soon.");
    setForm(initialState);
    setLoading(false);
  }

  return (
    <form className="form-grid card" onSubmit={onSubmit}>
      <h3>Send Project Brief</h3>
      <label>
        Name
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Your full name"
        />
      </label>
      <label>
        Email
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="name@company.com"
        />
      </label>
      <label>
        Phone
        <input
          required
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="+91 xxxxx xxxxx"
        />
      </label>
      <label>
        Service
        <select
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
        >
          <option>Website + Content</option>
          <option>Social Media Management</option>
          <option>Digital Marketing + Assets</option>
          <option>Complete Package</option>
        </select>
      </label>
      <label>
        Budget
        <select
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
        >
          <option>INR 50k - 1L</option>
          <option>INR 1L - 3L</option>
          <option>INR 3L - 5L</option>
          <option>INR 5L+</option>
        </select>
      </label>
      <label>
        Project Message
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Share your goal, timeline, and target audience."
        />
      </label>
      <input
        type="text"
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
        className="hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <button className="btn btn-primary" disabled={loading} type="submit">
        {loading ? "Sending..." : "Submit Request"}
      </button>
      {status ? <p>{status}</p> : null}
    </form>
  );
}
