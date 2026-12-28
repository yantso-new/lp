import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/content/case-studies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};

  const url = `/work/${slug}`;
  return {
    title: study.name,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: {
      title: study.title,
      description: study.summary,
      url,
      type: "article",
      images: ["/opengraph-image"],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <main className="case-study">
      <div className="case-head">
        <h1>{study.title}</h1>
        <dl className="facts">
          {study.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {study.body}
      <nav className="case-nav" aria-label="Case studies">
        <Link href="/#work">All work</Link>
        <Link href={`/work/${next.slug}`}>Next: {next.name}</Link>
      </nav>
    </main>
  );
}
