import type { ReactNode } from "react";

export type CaseStudy = {
  slug: string;
  /** Product name, used on the home page and in links. */
  name: string;
  /** Headline of the case study page. */
  title: string;
  summary: string;
  role: string;
  facts: [label: string, value: string][];
  body: ReactNode;
};
