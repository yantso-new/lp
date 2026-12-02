// Example content. Copy rule: real work only (Parcela Já, the blog articles, yantso.com).
// Anything not supplied is a labelled placeholder.
export const examples = [
  // The 3 pinned sheets
  {
    id: 'A-101-elevation', template: 'post', sheet: 'A-101', num: '1',
    title: 'Product design, drawn and built by the [[same hand.]]',
    lead: 'Elevation', note: 'yaniv_builds · spec, design, code, automation, with AI',
    drawing: 'elevation', titleSize: 34, third: { label: 'Type', value: 'Elevation' },
  },
  {
    id: 'A-201-handoff', template: 'post', sheet: 'A-201', num: '2',
    title: 'Section through the handoff',
    lead: 'Section A-A', note: 'cut through any product team · not to scale',
    drawing: 'handoff', third: { label: 'Revision', value: 'No handoff', red: true },
  },
  {
    id: 'A-401-parcela-ja', template: 'post', sheet: 'A-401', num: '4',
    title: 'Parcela Já: flow architecture',
    lead: 'Real project', note: 'drawn and built end to end',
    drawing: 'flow', third: { label: 'Type', value: 'Real project' },
  },

  // The 5 highlight covers
  { id: 'highlight-product', template: 'highlight', letter: 'A', label: 'A-100' },
  { id: 'highlight-ai-notes', template: 'highlight', letter: 'B', label: 'B-100' },
  { id: 'highlight-automate', template: 'highlight', letter: 'C', label: 'C-100' },
  { id: 'highlight-process', template: 'highlight', letter: 'P', label: 'Process' },
  { id: 'highlight-site-visit', template: 'highlight', letter: 'S', label: 'Visit', dark: true },

  // Profile photo frame (photo stays a placeholder until supplied; set `photo` to a file or URL)
  { id: 'profile-photo', template: 'profile', num: 'Y.T', sheet: 'A-101' },

  // C series: no project supplied yet
  {
    id: 'C-101-automation', template: 'post', sheet: 'C-101', num: '1',
    title: 'Automation: one manual task, gone',
    placeholder: '[project to be supplied]', third: { label: 'Type', value: 'Automate' },
  },

  // Carousel: 3 slides (illustrative content from the canvas)
  {
    id: 'A-311-carousel-1', template: 'carousel', sheet: 'A-311', num: '1', counter: { n: 1, N: 3 },
    title: 'One button, drawn then built', drawing: 'elevation',
  },
  {
    id: 'A-312-carousel-2', template: 'carousel', sheet: 'A-312', num: '2', counter: { n: 2, N: 3 },
    title: 'Detail: the drawing', drawing: 'dimension',
  },
  {
    id: 'A-313-carousel-3', template: 'carousel', sheet: 'A-313', num: '3', counter: { n: 3, N: 3 },
    title: 'Detail: the code',
    code: `.btn {\n  height: 48px;\n  padding: 0 20px;\n  font: 600 16px/1 var(--draft);\n  border-radius: 2px;\n}\n.btn:focus-visible {\n  outline: 2px solid var(--ink);\n  outline-offset: 3px;\n}`,
    body: 'Same hand, same file. The drawing and the rule that renders it.',
  },

  // Reel cover
  {
    id: 'A-301-reel-cover', template: 'reel', sheet: 'A-301', num: '3',
    title: 'From the drawing to the pull request.',
    body: 'One screen, from spec to pull request, by the same hand.',
    tag: { label: 'Build log', value: '[length]' },
    third: { label: 'Series', value: 'Detail' },
  },
];
