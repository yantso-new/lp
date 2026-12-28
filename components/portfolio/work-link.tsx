import Link from "next/link";
import type { ReactNode } from "react";
import { caseStudies } from "@/content/case-studies";

/** A project on the home page: its screens, then name, role and one line about it. */
export function WorkLink({ slug, children }: { slug: string; children: ReactNode }) {
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) throw new Error(`No case study named ${slug}`);

  return (
    <Link className={`place-${slug}`} href={`/work/${slug}`}>
      {children}
      <span className="caption">
        <b>{study.name}</b>
        <span className="role">{study.role}</span>
        <span className="summary">{study.summary}</span>
      </span>
    </Link>
  );
}
