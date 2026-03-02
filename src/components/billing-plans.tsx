"use client";

import { useState } from "react";

const plans = [
  {
    name: "Starter",
    monthly: 24999,
    annual: 239999,
    points: ["Business website setup", "Core SEO pages", "Monthly support window"],
  },
  {
    name: "Growth",
    monthly: 49999,
    annual: 479999,
    points: ["Website + social management", "Campaign and content system", "Monthly strategy review"],
  },
  {
    name: "Enterprise",
    monthly: 89999,
    annual: 859999,
    points: ["Full digital stack", "Advanced SEO and ads", "Dedicated optimization cycles"],
  },
];

export function BillingPlans() {
  const [mode, setMode] = useState<"monthly" | "annual">("monthly");

  return (
    <section className="detail-stack">
      <div className="billing-switch" role="tablist" aria-label="Billing cycle switch">
        <button
          type="button"
          className={mode === "monthly" ? "active" : ""}
          onClick={() => setMode("monthly")}
        >
          Monthly
        </button>
        <button
          type="button"
          className={mode === "annual" ? "active" : ""}
          onClick={() => setMode("annual")}
        >
          Annual (Save)
        </button>
      </div>
      <div className="grid-3">
        {plans.map((plan) => (
          <article key={plan.name} className="card">
            <h3>{plan.name}</h3>
            <p>
              <strong>
                INR {(mode === "monthly" ? plan.monthly : plan.annual).toLocaleString("en-IN")}
              </strong>{" "}
              / {mode === "monthly" ? "month" : "year"}
            </p>
            <ul className="points">
              {plan.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
