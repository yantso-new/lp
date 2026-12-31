import Link from "next/link";
import type { ReactNode } from "react";
import { caseStudies } from "@/content/case-studies";

type CaptionProps = { name: string; role: string; summary: string; status?: string; visit?: string };

function Caption({ name, role, summary, status, visit }: CaptionProps) {
  return (
    <div className="caption">
      <h3>
        {name}{" "}
        {status && <span className="status">{status}</span>}
      </h3>
      <p className="role">{role}</p>
      <p className="summary">{summary}</p>
      {visit && (
        <p className="visit">
          Visit {visit}
          <span className="sr-only"> (opens in a new tab)</span>
        </p>
      )}
    </div>
  );
}

/** A project with a case study: its screens, then name, role and one line about it. */
export function WorkLink({ slug, children }: { slug: string; children: ReactNode }) {
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) throw new Error(`No case study named ${slug}`);

  return (
    <Link className={`project project-${slug}`} href={`/work/${slug}`}>
      {children}
      <Caption {...study} />
    </Link>
  );
}

type SiteLinkProps = Omit<CaptionProps, "visit"> & {
  id: string;
  href: string;
  children: ReactNode;
};

/** A project without a case study, linked to the site itself. */
export function SiteLink({ id, href, children, ...caption }: SiteLinkProps) {
  return (
    <a className={`project project-${id}`} href={href} target="_blank" rel="noopener">
      {children}
      <Caption {...caption} visit={new URL(href).hostname.replace(/^www\./, "")} />
    </a>
  );
}
