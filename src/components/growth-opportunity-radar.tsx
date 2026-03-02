"use client";

import { useMemo, useState } from "react";

export function GrowthOpportunityRadar() {
  const [monthlyLeads, setMonthlyLeads] = useState(120);
  const [conversionRate, setConversionRate] = useState(4);
  const [avgDealValue, setAvgDealValue] = useState(45000);
  const [targetGrowth, setTargetGrowth] = useState(30);

  const result = useMemo(() => {
    const currentRevenue = monthlyLeads * (conversionRate / 100) * avgDealValue;
    const targetRevenue = currentRevenue * (1 + targetGrowth / 100);
    const gap = Math.max(0, targetRevenue - currentRevenue);

    const suggestions =
      conversionRate < 3
        ? ["Improve landing conversion flow", "Strengthen offer messaging"]
        : monthlyLeads < 100
          ? ["Increase SEO content reach", "Run paid demand campaigns"]
          : ["Scale social authority content", "Optimize lead qualification forms"];

    return { currentRevenue, targetRevenue, gap, suggestions };
  }, [avgDealValue, conversionRate, monthlyLeads, targetGrowth]);

  return (
    <section className="feature-marquee">
      <article className="feature-panel">
        <h3>Growth Opportunity Radar</h3>
        <p>Estimate revenue gap and get quick growth actions.</p>

        <label>
          Monthly Leads: {monthlyLeads}
          <input
            type="range"
            min={20}
            max={500}
            value={monthlyLeads}
            onChange={(e) => setMonthlyLeads(Number(e.target.value))}
          />
        </label>
        <label>
          Conversion Rate: {conversionRate}%
          <input
            type="range"
            min={1}
            max={20}
            value={conversionRate}
            onChange={(e) => setConversionRate(Number(e.target.value))}
          />
        </label>
        <label>
          Average Deal Value: INR {avgDealValue.toLocaleString("en-IN")}
          <input
            type="range"
            min={10000}
            max={200000}
            step={5000}
            value={avgDealValue}
            onChange={(e) => setAvgDealValue(Number(e.target.value))}
          />
        </label>
        <label>
          Target Growth: {targetGrowth}%
          <input
            type="range"
            min={5}
            max={120}
            value={targetGrowth}
            onChange={(e) => setTargetGrowth(Number(e.target.value))}
          />
        </label>
      </article>

      <article className="feature-panel">
        <h3>Radar Output</h3>
        <p>
          Current monthly revenue: <strong>INR {Math.round(result.currentRevenue).toLocaleString("en-IN")}</strong>
        </p>
        <p>
          Target monthly revenue: <strong>INR {Math.round(result.targetRevenue).toLocaleString("en-IN")}</strong>
        </p>
        <p>
          Opportunity gap: <strong>INR {Math.round(result.gap).toLocaleString("en-IN")}</strong>
        </p>
        <ul className="points">
          {result.suggestions.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}
