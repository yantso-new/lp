# Design foundations

## Portfolio (home page and case studies)
Lives in `app/(portfolio)`, with its own light look scoped under `.portfolio` in `portfolio.css`. The dark system below still applies to the blog and service pages.
- Pale grey page `#f3f4f4`, text `#121313`, secondary text `#5a5e5e`, hairlines `#d5d8d8`. Case study tiles are neutral `#e4e5e5`.
- Each product has one quiet colour behind its screens on the home page (`.tint-*` in `home.css`). The same colour is used in the hero and in the project tile. Do not use these colours for text or controls.
- Inter Tight, 400 and 500, tight tracking. Home headline 44–112px at 1.02 line height, section headings 28–44px, project names 18px, body 16–18px, with 1.55 line height for paragraphs on the home page. Case study titles stay at 36–68px.
- Space comes first. When a section feels full, show less or let it get taller; do not tighten it. `--gutter` (20–88px, `portfolio.css`) sets the page edge. `--gap` (16–44px) is the column gap for every home page grid, and `--section-space` (120–248px) separates sections; both are in `home.css`.
- Hero: the name is in the headline, with about 9.6vw above it and 8.4vw below. The intro sits beside it in four columns as two short paragraphs, then the links; it moves under the headline at 1200px and below. A full-width shelf of three products follows (two on mobile). The shelf runs past the fold: never fit the hero to the screen height by shrinking the space around the headline.
- Shelf screens take 52% of their panel on desktop and 64% at 1000px and below. The shelf height and its spacing are set in vw so the phones always reach its bottom edge.
- IndieHost Builder is hidden for now: its case study file stays in `content/case-studies`, `/work/indiehost` redirects to the work list, and showing it again means adding it back in `index.ts` and on the home page and removing that redirect.
- Evervida shows a product page. In its tile the desktop window and phone sit side by side so the price and button stay visible.
- 12-column grid with uneven project tiles, `--gap` between columns, 72–160px between rows and 4px corners. The header is sticky. No shadows, icons or arrows. Hairlines only in the experience list.
- Unfinished products carry a small status label beside the name (`status` in the case study file). Projects without a case study link to the live site with `<SiteLink>`.
- Motion: the hero shelf rises once on load and screens lift 10px on hover. Both, and smooth scrolling, are off with reduced motion.
- Home page rules live in `home.css`, scoped under `.home`. Rules shared with case studies live in `portfolio.css`.
- Case studies are files in `content/case-studies`; `index.ts` sets the reading order, which follows the home page. Screens live in `public/portfolio` and are shown with `<Screenshot>`, which needs each file's pixel size.

## Design intent
A restrained, dark portfolio and editorial blog for Yaniv Tsoref. Match the existing Geist typography and neutral palette. Use generous whitespace and clear reading hierarchy. Sanity Studio uses its own editor UI, without the marketing footer or cookie banner.

## Tokens
Source: `app/globals.css` and its Tailwind theme. Background `--background: oklch(0.145 0 0)`, foreground `--foreground: oklch(0.985 0 0)`, muted text `--muted-foreground: oklch(0.708 0 0)`, borders `--border: oklch(1 0 0 / 10%)`, focus `--ring`.
Geist Sans is the body and heading family; Geist Mono is for code. Editorial title: responsive 2.25–3.75rem, weight 600, line-height 1.1, tracking -0.04em. Intro: 1.125rem / 1.7. Body: 1.125rem / 1.85, maximum 44rem. Metadata: 0.875rem. Use a 0.25rem spacing unit, 1–2rem gutters, 6–8rem section padding, and 1.5rem paragraph gaps. Media radius uses `--radius`. Borders provide separation; avoid new shadows. Links transition color over 150ms and show an underlined focus state; respect reduced motion.

## Layout primitives
`.editorial-shell`: centered 72rem shell with responsive gutters. `.editorial-reading`: 44rem reading column. `.editorial-stack`: vertical flow. Rows wrap metadata and titles rather than overflowing. Touch navigation targets are at least 44px tall.

## Component primitives
Existing `components/ui/button.tsx`: Radix Slot backed primary, secondary, outline, ghost, destructive and link buttons. Existing Card, Badge, Separator, Sheet and Accordion retain their established tokens and APIs.
Editorial link: `.editorial-link`, with hover/focus-visible underline. Editorial empty state: `.editorial-empty`, bordered text panel. Article row: `.article-row`, a full linked row separated by borders. Rich text: `.article-body`, styled headings, paragraphs, lists, code, quotes, figures and links. Media uses Next Image with descriptive alt text.

## Feature components
The blog index, articles, and error state use the shared `Navbar` through the blog layout. The design-system page displays the same fixed site header, desktop links, project CTA, and mobile menu. Editorial shell top padding clears the fixed header. `ArticleRow` composes the row link, title, excerpt and publication metadata. `ArticleBody` renders Portable Text with the documented rich-text styles. Empty blog copy announces upcoming articles. Loading and failure states use plain editorial feedback; CMS errors must not masquerade as an empty blog.

## Accessibility and content
Keep strong foreground contrast, visible keyboard focus, semantic heading order (article title is the only H1), and readable line lengths. Images require alt text in Studio. Dates use English and UTC to keep output consistent. Publish authored articles only when requested. The five authored articles are version-controlled in `content/design-system-basics.ts` and `content/design-refinement.ts`; a published CMS entry with the same slug takes precedence. CMS failures remain visible. Public queries only show published articles with publication dates at or before now.

## Anti-patterns
No new palettes, gradients, decorative cards, artificial article counts, or animations for long-form reading. No CMS configuration details on public blog pages.

## Change log
- 2026-10-07: Documented existing foundations and added editorial primitives for blog and CMS connection feedback. Visual examples live at `/design-system` (noindex).

## Article composition
Article headers retain the 44rem reading measure. `.article-cover-wide` spans the editorial shell with a 2:1 desktop crop and a 3:2 mobile crop. `.article-layout` places a 15rem sticky contents navigation beside the 44rem body on desktop and stacks it above the body on smaller screens. Contents links have 44px targets; section headings preserve anchor offsets. Publication metadata includes an estimated reading time (200 words per minute). Use existing neutral tokens, media radius, and typography throughout.

- 2026-10-16: Added the first authored design-system article, wide cover composition, reading-time metadata, and responsive contents navigation.
