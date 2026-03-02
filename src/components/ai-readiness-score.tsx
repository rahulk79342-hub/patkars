"use client";

import { useMemo, useState } from "react";

export function AiReadinessScore() {
  const [schema, setSchema] = useState(true);
  const [faq, setFaq] = useState(true);
  const [fastSite, setFastSite] = useState(true);
  const [expertContent, setExpertContent] = useState(false);
  const [socialProof, setSocialProof] = useState(false);
  const [videoExplainers, setVideoExplainers] = useState(false);

  const result = useMemo(() => {
    const checks = [schema, faq, fastSite, expertContent, socialProof, videoExplainers];
    const score = Math.round((checks.filter(Boolean).length / checks.length) * 100);
    const next =
      score < 50
        ? ["Add schema and FAQ blocks", "Improve speed and mobile UX", "Publish expert content weekly"]
        : score < 80
          ? ["Add social proof and case pages", "Create short explainer videos", "Expand intent-based content clusters"]
          : ["Scale content automation", "Repurpose insights into video/reels", "Run branded demand campaigns"];
    return { score, next };
  }, [schema, faq, fastSite, expertContent, socialProof, videoExplainers]);

  return (
    <section className="feature-panel">
      <h3>AI Visibility Readiness Score</h3>
      <p>Measure how ready your brand is for AI-driven search and discovery.</p>
      <div className="check-grid">
        <label><input type="checkbox" checked={schema} onChange={() => setSchema(!schema)} /> Structured schema</label>
        <label><input type="checkbox" checked={faq} onChange={() => setFaq(!faq)} /> FAQ-rich pages</label>
        <label><input type="checkbox" checked={fastSite} onChange={() => setFastSite(!fastSite)} /> Fast website</label>
        <label><input type="checkbox" checked={expertContent} onChange={() => setExpertContent(!expertContent)} /> Expert content</label>
        <label><input type="checkbox" checked={socialProof} onChange={() => setSocialProof(!socialProof)} /> Case proof</label>
        <label><input type="checkbox" checked={videoExplainers} onChange={() => setVideoExplainers(!videoExplainers)} /> Video explainers</label>
      </div>
      <p>
        Readiness score: <strong>{result.score}/100</strong>
      </p>
      <ul className="points">
        {result.next.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
