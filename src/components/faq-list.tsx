"use client";

import { useState } from "react";
import { faqs } from "@/lib/site-data";

export function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="detail-stack">
      {faqs.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <article key={item.question} className="card faq-item">
            <button
              className="faq-btn"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              type="button"
            >
              <span>{item.question}</span>
              <span>{isOpen ? "-" : "+"}</span>
            </button>
            {isOpen ? <p>{item.answer}</p> : null}
          </article>
        );
      })}
    </div>
  );
}
