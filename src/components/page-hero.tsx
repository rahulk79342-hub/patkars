import type { ReactNode } from "react";
import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  panelTitle?: string;
  panelPoints?: string[];
  actions?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
};

export function PageHero({
  eyebrow,
  title,
  lead,
  panelTitle = "Engagement Focus",
  panelPoints = [],
  actions,
  imageSrc,
  imageAlt = "Section visual",
}: PageHeroProps) {
  return (
    <div className="page-hero">
      <article className="page-hero-main">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
        {actions ? <div className="cta-row">{actions}</div> : null}
      </article>
      <article className="page-hero-panel">
        <h3>{panelTitle}</h3>
        <ul className="points">
          {panelPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {imageSrc ? (
          <div className="hero-image">
            <Image src={imageSrc} alt={imageAlt} width={560} height={300} />
          </div>
        ) : null}
      </article>
    </div>
  );
}
