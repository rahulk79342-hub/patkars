"use client";

import { useEffect, useMemo, useState } from "react";

export function LivePulse() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const liveStats = useMemo(() => {
    const second = now.getSeconds();
    return {
      responseRate: 92 + (second % 5),
      activeTasks: 14 + (second % 4),
      uptime: "99.9%",
    };
  }, [now]);

  return (
    <section className="section">
      <div className="container live-strip">
        <article className="live-card">
          <span className="live-dot" />
          <strong>Live Delivery Status</strong>
          <p>Operations active | Updated {now.toLocaleTimeString()}</p>
        </article>
        <article className="live-card">
          <strong>{liveStats.responseRate}%</strong>
          <p>Campaign response quality</p>
        </article>
        <article className="live-card">
          <strong>{liveStats.activeTasks}</strong>
          <p>Active execution streams</p>
        </article>
        <article className="live-card">
          <strong>{liveStats.uptime}</strong>
          <p>Monitoring uptime baseline</p>
        </article>
      </div>
    </section>
  );
}
