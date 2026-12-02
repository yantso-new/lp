// Starting drawings, ported from the direction A canvas (APP-87).
// Each drawing is an inline SVG that scales to its container (viewBox + meet).

// Revision cloud: ported from the canvas. Path starts at 0,0 and walks the box clockwise.
export function cloud(w, h, r) {
  let d = 'M0 0';
  const nx = Math.max(1, Math.round(w / (2 * r)));
  const ny = Math.max(1, Math.round(h / (2 * r)));
  const sx = w / nx;
  const sy = h / ny;
  for (let i = 0; i < nx; i++) d += ` a${sx / 2} ${sx / 2} 0 0 1 ${sx} 0`;
  for (let i = 0; i < ny; i++) d += ` a${sy / 2} ${sy / 2} 0 0 1 0 ${sy}`;
  for (let i = 0; i < nx; i++) d += ` a${sx / 2} ${sx / 2} 0 0 1 ${-sx} 0`;
  for (let i = 0; i < ny; i++) d += ` a${sy / 2} ${sy / 2} 0 0 1 0 ${-sy}`;
  return d + ' z';
}

const wrap = (vb, label, inner) =>
  `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${label}">${inner}</svg>`;

export const drawings = {
  // A-201: section through the handoff
  handoff: wrap('0 0 360 210', 'Diagram: a design layer and a build layer, with the handoff layer between them crossed out in red', `
    <text x="0" y="14" font-family="Archivo" font-weight="700" font-size="11" fill="#121212">DESIGN</text>
    <rect x="0" y="22" width="360" height="34" fill="none" stroke="#121212" stroke-width="1.5"/>
    <g stroke="#121212" stroke-width=".7"><path d="M10 56l20-34M30 56l20-34M50 56l20-34M70 56l20-34M90 56l20-34M110 56l20-34M130 56l20-34M150 56l20-34M170 56l20-34M190 56l20-34M210 56l20-34M230 56l20-34M250 56l20-34M270 56l20-34M290 56l20-34M310 56l20-34M330 56l20-34"/></g>
    <path d="${cloud(300, 50, 7)}" transform="translate(30,76)" fill="none" stroke="#C21F17" stroke-width="2"/>
    <g font-family="Archivo" font-size="11" fill="#121212" font-weight="600"><text x="52" y="108">Spec</text><text x="122" y="108">Ticket</text><text x="200" y="108">Recording</text><text x="276" y="108">Thread</text></g>
    <path d="M160 84l40 36M200 84l-40 36" stroke="#C21F17" stroke-width="2"/>
    <text x="0" y="158" font-family="Archivo" font-weight="700" font-size="11" fill="#121212">BUILD</text>
    <rect x="0" y="166" width="360" height="34" fill="#121212"/>
    <text x="12" y="188" font-family="Archivo" font-weight="600" font-size="12" fill="#F7F6F1">Production code, from the same drawing</text>`),

  // A-401: Parcela Já flow architecture (boxes are unlabelled on the canvas; labels come from the post text)
  flow: wrap('0 0 104 58', 'Flow architecture: two rows of three steps feeding one highlighted output', `
    <g fill="none" stroke="#121212" stroke-width="1.2">
      <rect x="1" y="6" width="22" height="12"/><rect x="32" y="6" width="22" height="12"/><rect x="63" y="6" width="22" height="12"/>
      <rect x="1" y="38" width="22" height="12"/><rect x="32" y="38" width="22" height="12"/><rect x="63" y="36" width="38" height="16" stroke-width="2"/>
      <path d="M23 12h9M54 12h9M23 44h9M54 44h9M85 12h8v24"/>
    </g>`),

  // A-301: detail, one button, dimensioned
  button: wrap('0 0 104 66', 'Detail: a button with its height dimensioned', `
    <rect x="8" y="18" width="78" height="28" rx="1.5" fill="#121212"/>
    <rect x="26" y="30" width="42" height="4" fill="#F7F6F1"/>
    <path d="M94 18v28M91 18h6M91 46h6M8 8h78M8 5v6M86 5v6" stroke="#121212" stroke-width="1" fill="none"/>
    <text x="96" y="35" font-family="IBM Plex Mono" font-size="9" fill="#121212">48</text>
    <text x="38" y="6" font-family="IBM Plex Mono" font-size="9" fill="#121212">auto</text>`),

  // A-311: elevation of an illustrative screen with the primary button circled
  elevation: wrap('0 0 250 160', 'Illustrative screen with the primary button circled', `
    <rect x="1" y="1" width="248" height="158" fill="none" stroke="#121212" stroke-width="1.2"/>
    <path d="M1 22h248M60 22v137" stroke="#121212" stroke-width="1"/>
    <g fill="#5A5954"><rect x="8" y="34" width="40" height="3"/><rect x="8" y="44" width="32" height="3"/><rect x="8" y="54" width="36" height="3"/><rect x="72" y="36" width="90" height="4"/><rect x="72" y="56" width="160" height="2"/><rect x="72" y="70" width="160" height="2"/><rect x="72" y="84" width="160" height="2"/><rect x="72" y="98" width="160" height="2"/></g>
    <rect x="188" y="6" width="54" height="11" fill="#121212"/>
    <circle cx="215" cy="11.5" r="16" fill="none" stroke="#121212" stroke-width="1.2"/>
    <text x="74" y="140" font-family="Public Sans" font-size="9" fill="#5A5954">Illustrative screen. Not a client project.</text>`),

  // A-312: dimensioned button drawing
  dimension: wrap('0 0 260 150', 'Dimensioned drawing of a button: 48 tall, radius 2, focus ring 2 px', `
    <rect x="30" y="44" width="180" height="52" rx="2" fill="#121212"/>
    <text x="62" y="76" font-family="Archivo" font-weight="600" font-size="16" fill="#F7F6F1">Request site visit</text>
    <rect x="24" y="38" width="192" height="64" rx="4" fill="none" stroke="#121212" stroke-dasharray="3 3"/>
    <path d="M232 44v52M228 44h8M228 96h8" stroke="#121212" fill="none"/>
    <text x="238" y="74" font-family="IBM Plex Mono" font-size="11" fill="#121212">48</text>
    <path d="M30 22h28M30 18v8M58 18v8" stroke="#121212" fill="none"/>
    <text x="34" y="14" font-family="IBM Plex Mono" font-size="11" fill="#121212">20</text>
    <text x="30" y="124" font-family="Public Sans" font-size="11" fill="#34332F">radius 2 · Archivo 600, 16/1 · focus: 2 ring, 3 out</text>`),

  // B-101: before / after
  slop: wrap('0 0 104 62', 'Before and after: a generic layout becomes a focused one', `
    <g fill="none" stroke="#121212" stroke-width="1"><rect x="1" y="4" width="42" height="54"/><rect x="61" y="4" width="42" height="54"/></g>
    <g fill="#5A5954"><rect x="6" y="10" width="30" height="3"/><rect x="6" y="16" width="22" height="3"/><rect x="6" y="26" width="14" height="7"/><rect x="23" y="26" width="14" height="7"/><rect x="6" y="37" width="14" height="7"/><rect x="23" y="37" width="14" height="7"/></g>
    <g fill="#121212"><rect x="66" y="12" width="30" height="5"/><rect x="66" y="21" width="24" height="2"/><rect x="66" y="34" width="20" height="9"/></g>
    <path d="M47 31h10M53 27l4 4-4 4" fill="none" stroke="#121212" stroke-width="1.2"/>`),

  // B-102: vague prompt struck, numbered feedback
  feedback: wrap('0 0 104 58', 'A vague prompt struck out in red above two numbered, specific notes', `
    <text x="4" y="20" font-family="Archivo" font-size="12" font-weight="700" fill="#5A5954">“make it premium”</text>
    <path d="M3 16h98" stroke="#C21F17" stroke-width="1.6"/>
    <g fill="#121212"><circle cx="9" cy="34" r="5" fill="none" stroke="#121212"/><rect x="19" y="32" width="70" height="3"/><circle cx="9" cy="49" r="5" fill="none" stroke="#121212"/><rect x="19" y="47" width="56" height="3"/></g>
    <text x="7" y="37" font-family="Archivo" font-size="7" font-weight="700" fill="#121212">1</text><text x="7" y="52" font-family="Archivo" font-size="7" font-weight="700" fill="#121212">2</text>`),

  // A-102: spec table
  spec: wrap('0 0 104 54', 'A specification table: labels left, values right', `
    <g fill="none" stroke="#121212" stroke-width="1"><rect x="1" y="2" width="102" height="50"/><path d="M1 14h102M1 27h102M1 40h102M30 2v50"/></g>
    <g fill="#121212"><rect x="5" y="7" width="20" height="2.5"/><rect x="5" y="20" width="16" height="2.5"/><rect x="5" y="33" width="20" height="2.5"/><rect x="5" y="45" width="12" height="2.5"/></g>
    <g fill="#5A5954"><rect x="35" y="7" width="54" height="2.5"/><rect x="35" y="20" width="40" height="2.5"/><rect x="35" y="33" width="60" height="2.5"/><rect x="35" y="45" width="30" height="2.5"/></g>`),

  // B-103: site to mini design system
  system: wrap('0 0 104 54', 'Loose site parts on the left become a tidy component on the right', `
    <rect x="2" y="4" width="30" height="10" rx="5" fill="none" stroke="#5A5954"/>
    <rect x="6" y="20" width="24" height="12" fill="#5A5954"/>
    <rect x="2" y="38" width="34" height="9" rx="1" fill="none" stroke="#5A5954" stroke-dasharray="2 2"/>
    <path d="M44 9l16 16M44 26h16M44 43l16-16M56 22l4 4-4 4" fill="none" stroke="#121212" stroke-width="1.1"/>
    <rect x="66" y="18" width="36" height="16" rx="1.5" fill="#121212"/>`),
};

// Labelled placeholder, used for the C series and for anything not yet supplied.
export const placeholder = (text) =>
  `<div class="hatch ph-box"><span>${text}</span></div>`;
