// APP-89: the first 9 grid posts for yaniv_builds, in profile order (left to right, top to bottom).
// Export: pnpm instagram -- --spec instagram/posts.mjs --out instagram/posts
// Copy rule: real work only (Parcela Já, the blog articles, yantso.com). No client metrics, logos, testimonials or years.
// Nothing here is posted. Yaniv posts, or approves posting, after review.

const sheet = (o) => ({ template: 'post', ...o });

// Pieces the exporter renders. Carousel slides and the Reel cover are separate PNGs but ONE post each.
export const examples = [
  // 1 pinned
  sheet({
    id: '01-A-101-elevation', sheet: 'A-101', num: '1',
    title: 'Product design, drawn and built by the [[same hand.]]',
    lead: 'Elevation', note: 'yaniv_builds · spec, design, code, automation, with AI',
    drawing: 'elevation', titleSize: 34, third: { label: 'Type', value: 'Elevation' },
  }),
  // 2 pinned
  sheet({
    id: '02-A-201-handoff', sheet: 'A-201', num: '2', title: 'Section through the handoff',
    lead: 'Section A-A', note: 'cut through any product team · not to scale',
    drawing: 'handoff', third: { label: 'Revision', value: 'No handoff', red: true },
  }),
  // 3 pinned
  sheet({
    id: '03-A-401-parcela-ja', sheet: 'A-401', num: '4', title: 'Parcela Já: flow architecture',
    lead: 'Real project', note: 'discovery, scoping, flow architecture',
    drawing: 'flow', third: { label: 'Type', value: 'Real project' },
  }),
  // 4 carousel (3 slides). Replaces the profile mock's single A-301 tile; see the card comment.
  {
    id: '04-A-311-carousel-1', template: 'carousel', sheet: 'A-311', num: '1', counter: { n: 1, N: 3 },
    title: 'One button, drawn then built', drawing: 'elevation',
  },
  {
    id: '04-A-312-carousel-2', template: 'carousel', sheet: 'A-312', num: '2', counter: { n: 2, N: 3 },
    title: 'Detail: the drawing', drawing: 'dimension',
  },
  {
    id: '04-A-313-carousel-3', template: 'carousel', sheet: 'A-313', num: '3', counter: { n: 3, N: 3 },
    title: 'Detail: the code',
    code: `.btn {\n  height: 48px;\n  padding: 0 20px;\n  font: 600 16px/1 var(--draft);\n  border-radius: 2px;\n}\n.btn:focus-visible {\n  outline: 2px solid var(--ink);\n  outline-offset: 3px;\n}`,
    body: 'Same hand, same file. The drawing and the rule that renders it.',
  },
  // 5
  sheet({
    id: '05-B-101-ai-slop', sheet: 'B-101', num: '1', title: 'Fix AI slop in web design',
    lead: 'Before and after', note: 'from the blog',
    drawing: 'slop', third: { label: 'Type', value: 'AI notes' },
  }),
  // 6 NOT READY: waits for a real project from Yaniv
  sheet({
    id: '06-C-101-automation', sheet: 'C-101', num: '1', title: 'Automation: one manual task, gone',
    placeholder: '[project to be supplied]', third: { label: 'Type', value: 'Automate' },
  }),
  // 7
  sheet({
    id: '07-B-102-feedback', sheet: 'B-102', num: '2', title: 'Give AI better design feedback',
    lead: 'Struck: a vague note', note: 'kept: two specific ones',
    drawing: 'feedback', third: { label: 'Type', value: 'AI notes' },
  }),
  // 8
  sheet({
    id: '08-A-102-spec', sheet: 'A-102', num: '2', title: 'How I spec a product before I draw it',
    lead: 'Spec sheet', note: 'labels left, decisions right',
    drawing: 'spec', third: { label: 'Type', value: 'Spec' },
  }),
  // 9
  sheet({
    id: '09-B-103-mini-system', sheet: 'B-103', num: '3', title: 'Turn a site into a mini design system',
    lead: 'Loose parts in, one component out', note: 'from the blog',
    drawing: 'system', third: { label: 'Type', value: 'AI notes' },
  }),
  // Extra: the Reel cover. Needs a recorded build log, so it is not one of the 9 and not ready until the video exists.
  {
    id: 'X-A-301-reel-cover', template: 'reel', sheet: 'A-301', num: '3',
    title: 'From the drawing to the pull request.',
    body: 'One screen, from spec to pull request, by the same hand.',
    tag: { label: 'Build log', value: '[length]' },
    third: { label: 'Series', value: 'Detail' },
  },
];

const CTA = 'Link in bio: yantso.com';

// One entry per post, in grid order. `files` are the PNGs from the kit. `ready: false` means do not post.
export const posts = [
  {
    n: 1, sheet: 'A-101', format: 'Single post (pinned)', files: ['01-A-101-elevation'], ready: true,
    claims: 'No facts beyond what yantso.com says: Yaniv designs and builds, with AI.',
    first: 'I design the product and I build it. Same hand, no handoff.',
    body: 'Spec, design, code and automation, with AI, by one person. That is what this page is for: product design that ships, without a gap between the drawing and the real thing.',
    cta: CTA + '. Book a call there if you have a product to ship.',
    tags: ['#productdesign', '#designengineer', '#nextjs', '#aidesign', '#buildinpublic'],
  },
  {
    n: 2, sheet: 'A-201', format: 'Single post (pinned)', files: ['02-A-201-handoff'], ready: true,
    claims: 'A general point about handoffs, drawn as a diagram. No client claim.',
    first: 'Most of the cost in a product team hides in the handoff.',
    body: 'Spec, ticket, recording, thread: four ways to carry a decision from design to build. Each one loses something on the way. I cross the layer out. The same person draws it and ships it, so the code comes from the same drawing.',
    cta: CTA + '. Tell me where your handoff leaks.',
    tags: ['#productdesign', '#designsystems', '#designengineer', '#startups', '#ux'],
  },
  {
    n: 3, sheet: 'A-401', format: 'Single post (pinned)', files: ['03-A-401-parcela-ja'], ready: true,
    claims: 'Parcela Já fintech case study: discovery, scoping, flow architecture. No metrics, no logo, no result.',
    first: 'Parcela Já: how the flows fit together before any screen was drawn.',
    body: 'A fintech product I worked on, from discovery and scoping to the flow architecture. This sheet is the shape of the flows, not the screens. The full case study is on the site.',
    cta: 'Read the case study: yantso.com/case-studies/parcela-ja (link in bio).',
    tags: ['#fintech', '#productdesign', '#ux', '#casestudy', '#flowarchitecture'],
  },
  {
    n: 4, sheet: 'A-311 to A-313', format: 'Carousel, 3 slides', files: ['04-A-311-carousel-1', '04-A-312-carousel-2', '04-A-313-carousel-3'], ready: true,
    claims: 'Illustrative button, labelled on slide 1 as not a client project. Code is a real CSS rule, not a client artifact.',
    first: 'One button, drawn and then built. Swipe for the drawing and the code.',
    body: 'Slide 1: where the button sits. Slide 2: the decision, with its dimensions. Slide 3: the same decision as code. The drawing and the rule that renders it live in the same file. This is a made-up screen, not a client project.',
    cta: 'Want this for your product? Link in bio: yantso.com.',
    tags: ['#designengineer', '#uidesign', '#css', '#designtocode', '#productdesign'],
  },
  {
    n: 5, sheet: 'B-101', format: 'Single post', files: ['05-B-101-ai-slop'], ready: true,
    claims: 'Taken from the blog article "How to Fix AI Slop in Web Design": an AI draft is a start; gather the pieces, set foundations, refine section by section.',
    first: 'An AI draft is a start, not a design.',
    body: 'Put every heading, button and card from the page side by side. The inconsistencies show up fast. Set a small set of shared decisions, then refine one section at a time. Full write-up on the blog.',
    cta: 'Read it: yantso.com/blog/how-to-fix-ai-slop-in-web-design (link in bio).',
    tags: ['#aidesign', '#webdesign', '#uidesign', '#designsystems', '#llm'],
  },
  {
    n: 6, sheet: 'C-101', format: 'Single post', files: ['06-C-101-automation'], ready: false,
    claims: 'NOT READY. Needs a real project Yaniv names. Do not post the placeholder.',
    first: '[project to be supplied]',
    body: '[Yaniv names one real automation he built: the manual task, what runs now, who uses it. No numbers unless he confirms them.]',
    cta: CTA + '.',
    tags: ['#automation', '#internaltools', '#operations', '#nocode', '#productdesign'],
  },
  {
    n: 7, sheet: 'B-102', format: 'Single post', files: ['07-B-102-feedback'], ready: true,
    claims: 'Taken from the blog article "How to Give AI Design Feedback That Leads Somewhere".',
    first: '"Make it premium" is not feedback.',
    body: 'Say what is wrong, what you want, and what must stay. One problem per instruction. Then check the result against what you asked for. Full write-up on the blog.',
    cta: 'Read it: yantso.com/blog/give-ai-better-design-feedback (link in bio).',
    tags: ['#aidesign', '#promptengineering', '#uxdesign', '#webdesign', '#llm'],
  },
  {
    n: 8, sheet: 'A-102', format: 'Single post', files: ['08-A-102-spec'], ready: true,
    claims: 'Describes Yaniv\'s own method in general terms. No blog article backs it, so Yaniv confirms the wording is how he actually works before it posts.',
    first: 'I write the spec before I draw anything.',
    body: 'Who it is for, what they need to do, what the product must never do. Written down as decisions, not wishes. Then the drawing has something to be right or wrong about. [Yaniv: confirm this matches how you work.]',
    cta: CTA + '. Bring me a product that needs a spec.',
    tags: ['#productdesign', '#productmanagement', '#startups', '#ux', '#designprocess'],
  },
  {
    n: 9, sheet: 'B-103', format: 'Single post', files: ['09-B-103-mini-system'], ready: true,
    claims: 'Taken from the blog article "Turn Your Website Into a Mini Design System": inventory, shared decisions, variants vs states, prove it on a real section.',
    first: 'You do not need a big design system. You need a small one that works.',
    body: 'Collect what the site already has. Name the shared decisions. Separate variants from states. Rebuild one real section with it. If one shared change updates the whole site, it works. Full write-up on the blog.',
    cta: 'Read it: yantso.com/blog/turn-a-website-into-a-mini-design-system (link in bio).',
    tags: ['#designsystems', '#webdesign', '#uidesign', '#frontend', '#nextjs'],
  },
];

// Posting rhythm after the first 9.
export const rhythm = {
  cadence: 'Three posts a week: Monday, Wednesday, Friday. One Reel a month once the first build log exists.',
  order: 'Rotate B (AI notes) -> A (product) -> B -> A -> C (automation, only when a real project is named). P (process) fills a gap when A or C is not ready. Never post two of the same series in a row.',
  numbering: 'Next sheet in a series = the highest number used + 1 (B-103 -> B-104). A carousel takes the next free hundred-slot for its slides: A-311, A-312, A-313, then A-321... Each new post is one line in posts.mjs plus a PNG from the kit.',
  source: 'B posts come from a blog article on yantso.com, one sheet per article. A posts come from a real project or a method Yaniv confirms. C posts need a named real project.',
  checks: 'Every new post goes through the Proof and Do-not-claim lists before it is shown.',
};
