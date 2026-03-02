"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function formatSegment(segment: string) {
  return segment
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function Breadcrumbs() {
  const pathname = usePathname();

  if (!pathname || pathname === "/") {
    return null;
  }

  const segments = pathname.split("/").filter(Boolean);

  return (
    <div className="crumb-wrap">
      <div className="container crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {segments.map((segment, index) => {
          const href = `/${segments.slice(0, index + 1).join("/")}`;
          const isLast = index === segments.length - 1;

          return (
            <span key={href}>
              <span>/</span>{" "}
              {isLast ? <span>{formatSegment(segment)}</span> : <Link href={href}>{formatSegment(segment)}</Link>}
            </span>
          );
        })}
      </div>
    </div>
  );
}
