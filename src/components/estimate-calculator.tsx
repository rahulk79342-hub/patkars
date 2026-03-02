"use client";

import { useMemo, useState } from "react";

type Service = "website" | "social" | "marketing";

const serviceCost: Record<Service, number> = {
  website: 90000,
  social: 60000,
  marketing: 80000,
};

const frameworkMultiplier = {
  "Next.js": 1.25,
  React: 1.15,
  HTML: 1,
};

export function EstimateCalculator() {
  const [services, setServices] = useState<Service[]>(["website"]);
  const [framework, setFramework] = useState<keyof typeof frameworkMultiplier>("Next.js");
  const [months, setMonths] = useState(3);

  const estimate = useMemo(() => {
    const base = services.reduce((sum, key) => sum + serviceCost[key], 0);
    const total = Math.round(base * frameworkMultiplier[framework] * (months / 3));
    return total;
  }, [services, framework, months]);

  function toggleService(service: Service) {
    setServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service],
    );
  }

  return (
    <section className="card detail-stack">
      <h3>Quick Budget Estimator</h3>
      <p>Use this for rough planning. Final quote depends on exact scope.</p>
      <div className="toggle-row">
        <button
          type="button"
          className={`chip ${services.includes("website") ? "chip-active" : ""}`}
          onClick={() => toggleService("website")}
        >
          Website
        </button>
        <button
          type="button"
          className={`chip ${services.includes("social") ? "chip-active" : ""}`}
          onClick={() => toggleService("social")}
        >
          Social
        </button>
        <button
          type="button"
          className={`chip ${services.includes("marketing") ? "chip-active" : ""}`}
          onClick={() => toggleService("marketing")}
        >
          Marketing
        </button>
      </div>
      <label>
        Framework
        <select value={framework} onChange={(e) => setFramework(e.target.value as keyof typeof frameworkMultiplier)}>
          <option>Next.js</option>
          <option>React</option>
          <option>HTML</option>
        </select>
      </label>
      <label>
        Duration: {months} months
        <input
          type="range"
          min={1}
          max={12}
          value={months}
          onChange={(e) => setMonths(Number(e.target.value))}
        />
      </label>
      <p>
        Estimated project budget: <strong>INR {estimate.toLocaleString("en-IN")}</strong>
      </p>
    </section>
  );
}
