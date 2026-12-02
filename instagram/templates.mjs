// Direction A (drawing set) templates for yaniv_builds.
// Every template is a pure function: spec in, HTML out. Designed at a small
// "design size" and scaled up with a CSS transform to the exact export size,
// so type and linework stay vector-sharp and match the canvas proportions.
import { cloud, drawings, placeholder } from './drawings.mjs';

export const SIZES = {
  post: { w: 1080, h: 1350, dw: 432 },
  carousel: { w: 1080, h: 1350, dw: 324 },
  reel: { w: 1080, h: 1920, dw: 378 },
  highlight: { w: 1080, h: 1080, dw: 360 },
  profile: { w: 1080, h: 1080, dw: 360 },
};

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// [[text]] marks a revision cloud. Everything else is escaped text.
const rich = (s = '') => esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="rev">$1</span>');

const FONTS =
  'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Public+Sans:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap';

const CSS = `
:root{--vellum:#F7F6F1;--board:#E3E2DB;--ink:#121212;--graphite:#34332F;--muted:#5A5954;--code:#EFEEE7;--red:#C21F17}
*{box-sizing:border-box}
html,body{margin:0;background:var(--board)}
body{font-family:"Public Sans",sans-serif;color:var(--graphite)}
.stage{position:relative;overflow:hidden;flex:none}
.frame{position:absolute;left:0;top:0;transform-origin:0 0;background:var(--vellum);overflow:visible}
.sheetin{position:absolute;border:2px solid var(--ink);display:flex;flex-direction:column}
.dt{display:flex;align-items:flex-end;gap:12px;border-bottom:3px solid var(--ink);padding-bottom:8px;position:relative;flex:none}
.dt::after{content:"";position:absolute;left:0;right:0;bottom:-7px;border-bottom:1px solid var(--ink)}
.h{font-family:Archivo,sans-serif;font-stretch:76%;font-weight:800;text-transform:uppercase;color:var(--ink);letter-spacing:-.005em;line-height:.95;margin:0;flex:1;min-width:0}
.bub{flex:none;border-radius:50%;background:var(--vellum);border:2px solid var(--ink);display:grid;grid-template-rows:1fr 1fr;text-align:center;font-family:Archivo,sans-serif;color:var(--ink);overflow:hidden}
.bub span{display:flex;align-items:center;justify-content:center}
.bub span:first-child{border-bottom:1.5px solid var(--ink);font-weight:800;padding-top:3px}
.bub span:last-child{font-weight:600;padding-bottom:3px}
.bub.dark{background:var(--ink);color:var(--vellum)}
.bub.dark span:first-child{border-color:var(--vellum)}
.tb{display:grid;border-top:2px solid var(--ink);font-family:Archivo,sans-serif;color:var(--ink);flex:none}
.tb div{padding:6px 8px;border-left:1px solid var(--ink);min-width:0}
.tb div:first-child{border-left:0}
.tb small{display:block;font:600 9px/1.2 Archivo,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.tb b{font-weight:700;font-size:13px}
.tb .red{color:var(--red)}
.fill{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.fill>svg{width:100%;height:100%}
.fill.col{flex-direction:column;justify-content:center;align-items:stretch;gap:10px}
.lede{font:500 12px/1.4 Archivo,sans-serif;color:var(--muted);margin-top:14px;flex:none}
.lede b{color:var(--ink)}
.copy{font-size:12px;line-height:1.4;color:var(--graphite)}
.mono{font-family:"IBM Plex Mono",monospace}
pre.code{margin:0;background:var(--code);border:1px solid rgba(18,18,18,.22);padding:12px;font-size:11.5px;line-height:1.5;color:var(--ink);white-space:pre}
.hatch{background:repeating-linear-gradient(135deg,rgba(18,18,18,.14) 0 1px,transparent 1px 6px)}
.ph-box{width:100%;height:100%;border:1px dashed var(--muted);display:grid;place-items:center;padding:8px}
.ph-box span{font:italic 400 13px/1.2 "Public Sans",sans-serif;color:var(--muted);background:var(--vellum);padding:2px 6px;text-align:center}
.rev{position:relative;display:inline-block;white-space:nowrap}
.rev>svg{position:absolute;overflow:visible;pointer-events:none}
.safe{position:absolute;pointer-events:none;border:1px dashed rgba(194,31,23,.55);display:none}
body.guides .safe{display:block}
/* Overflow is shown, never clipped: the offending box gets a red outline and a flag. */
.over{outline:2px solid var(--red);outline-offset:-2px;background-image:repeating-linear-gradient(135deg,rgba(194,31,23,.12) 0 1px,transparent 1px 6px)}
.sheetin.over::after{content:"OVERFLOW";position:absolute;top:-1px;right:-1px;background:var(--red);color:var(--vellum);font:700 9px/1 Archivo,sans-serif;letter-spacing:.08em;padding:3px 5px}
`;

const bubble = (num, sheet, size, nSize, sSize, dark, extra = '') =>
  `<div class="bub${dark ? ' dark' : ''}" style="width:${size}px;height:${size}px;${extra}"><span style="font-size:${nSize}px">${esc(num)}</span><span style="font-size:${sSize}px">${esc(sheet)}</span></div>`;

const titleBlock = (spec, cols, bleed) => {
  const third = spec.third || { label: 'Type', value: '' };
  return `<div class="tb" style="grid-template-columns:${cols};${bleed ? `margin:0 -${bleed}px` : ''}">
    <div><small>Sheet</small><b style="font-size:18px">${esc(spec.sheet)}</b></div>
    <div><small>Drawn and built by</small><b>Y. Tsoref</b></div>
    <div><small>${esc(third.label)}</small><b${third.red ? ' class="red"' : ''}>${esc(third.value)}</b></div>
  </div>`;
};

// What goes in the middle of a sheet: a drawing, a placeholder, code, or text.
const content = (spec) => {
  if (spec.placeholder) return `<div class="fill" data-fit>${placeholder(esc(spec.placeholder))}</div>`;
  if (spec.code)
    return `<div class="fill col" data-fit><pre class="code mono" data-fit>${esc(spec.code)}</pre>${spec.body ? `<div class="copy">${rich(spec.body)}</div>` : ''}</div>`;
  if (spec.drawing) {
    const svg = drawings[spec.drawing] || spec.drawing;
    return `<div class="fill" data-fit style="padding:${spec.drawingPad ?? 14}px 0">${svg}</div>`;
  }
  return `<div class="fill col" data-fit><div class="copy" style="font-size:15px;line-height:1.5">${rich(spec.body || '')}</div></div>`;
};

const lede = (spec) =>
  spec.lead || spec.note
    ? `<div class="lede">${spec.lead ? `<b>${esc(spec.lead)}</b>` : ''}${spec.lead && spec.note ? ' · ' : ''}${esc(spec.note || '')}</div>`
    : '';

function post(spec) {
  const { dw } = SIZES.post;
  const dh = 540;
  return {
    dw, dh,
    html: `
    <div class="sheetin" data-fit style="inset:14px;padding:18px 18px 0">
      <div class="dt">${bubble(spec.num, spec.sheet, 50, 16, 10)}<h2 class="h" data-fitx style="font-size:${spec.titleSize ?? 38}px">${rich(spec.title)}</h2></div>
      ${lede(spec)}
      ${content(spec)}
      ${titleBlock(spec, '1.1fr 2fr 1.3fr', 18)}
    </div>
    <div class="safe" style="left:${(dw - dh * 0.75) / 2}px;right:${(dw - dh * 0.75) / 2}px;top:0;bottom:0"></div>`,
  };
}

function carousel(spec) {
  const dw = SIZES.carousel.dw;
  const dh = 405;
  const counter = spec.counter ? `${spec.counter.n} of ${spec.counter.N}` : '';
  const third = spec.third || { label: 'Slide', value: counter };
  return {
    dw, dh,
    html: `
    <div class="sheetin" data-fit style="inset:11px;padding:14px 14px 0">
      <div class="dt">${bubble(spec.num, spec.sheet, 40, 13, 9)}<h3 class="h" data-fitx style="font-size:${spec.titleSize ?? 28}px">${rich(spec.title)}</h3></div>
      ${lede(spec)}
      ${content(spec)}
      ${titleBlock({ ...spec, third }, '1fr 1.7fr 1.2fr', 14)}
    </div>
    <div class="safe" style="left:${(dw - dh * 0.75) / 2}px;right:${(dw - dh * 0.75) / 2}px;top:0;bottom:0"></div>`,
  };
}

function reel(spec) {
  const dw = SIZES.reel.dw;
  const dh = 672;
  const band = (dw * 4) / 3; // the grid shows 3:4, so the centre band is dw*4/3 tall
  const rule = [1, 2, 3, 4]
    .map((n) => `<span style="padding:5px 0;${n > 1 ? 'border-left:1px solid #121212' : ''}">${n}</span>`)
    .join('');
  return {
    dw, dh,
    html: `
    <div class="sheetin" data-fit style="inset:14px;padding:0">
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-bottom:1px solid #121212;font:600 10px/1 Archivo,sans-serif;color:#5A5954;text-align:center">${rule}</div>
      <div data-fit style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding:0 22px;gap:18px">
        ${bubble(spec.num, spec.sheet, 72, 22, 12)}
        <h2 class="h" data-fitx style="flex:none;font-size:${spec.titleSize ?? 50}px">${rich(spec.title)}</h2>
        ${spec.body ? `<div style="font:500 14px/1.45 'Public Sans',sans-serif;color:#34332F">${rich(spec.body)}</div>` : ''}
        ${spec.tag ? `<div style="display:flex;gap:8px;align-items:center;font:600 12px/1 Archivo,sans-serif;color:#121212"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#121212" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg><span>${esc(spec.tag.label)} · <i style="font-weight:400;color:#5A5954">${esc(spec.tag.value)}</i></span></div>` : ''}
      </div>
      ${titleBlock(spec, '1fr 1.6fr 1.2fr')}
    </div>
    <div class="safe" style="left:0;right:0;top:${(dh - band) / 2}px;bottom:${(dh - band) / 2}px"></div>`,
  };
}

function highlight(spec) {
  const dw = SIZES.highlight.dw;
  return {
    dw, dh: dw,
    html: `<div style="position:absolute;inset:0;display:grid;place-items:center;background:var(--vellum)">
      ${bubble(spec.letter, spec.label, 230, 96, 34, spec.dark, 'border-width:4px').replace('class="bub', 'class="big bub')}
    </div>
    <style>.big span:first-child{border-bottom-width:3px;padding-top:14px}.big span:last-child{padding-bottom:14px}</style>`,
  };
}

function profile(spec) {
  const dw = SIZES.profile.dw;
  const photo = spec.photo
    ? `<img src="${esc(spec.photo)}" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover">`
    : `<div class="hatch" style="width:100%;height:100%;border-radius:50%;background-color:var(--board);display:grid;place-items:center"><span style="font:italic 400 17px/1.2 'Public Sans',sans-serif;color:var(--muted)">Your photo</span></div>`;
  return {
    dw, dh: dw,
    html: `<div style="position:absolute;inset:0;display:grid;place-items:center">
      <div style="position:relative;width:300px;height:300px">
        <div style="width:300px;height:300px;border-radius:50%;border:5px solid var(--ink);padding:12px;background:var(--vellum)">${photo}</div>
        ${bubble(spec.num || 'Y.T', spec.sheet || 'A-101', 100, 30, 20, false, 'position:absolute;right:-16px;bottom:-10px;border-width:4px')}
      </div>
    </div>`,
  };
}

const BUILDERS = { post, carousel, reel, highlight, profile };

// A piece scaled to its export size (or smaller, for the contact sheet).
export function piece(spec, scale = 1) {
  const size = SIZES[spec.template];
  if (!size) throw new Error(`Unknown template "${spec.template}"`);
  const { dw, dh, html } = BUILDERS[spec.template](spec);
  const s = size.w / dw;
  const W = size.w * scale;
  const H = size.h * scale;
  return `<div class="stage" style="width:${W}px;height:${H}px"><div class="frame" style="width:${dw}px;height:${dh}px;transform:scale(${s * scale})">${html}</div></div>`;
}

const SCRIPT = `
const cloud=${cloud.toString()};
function run(){
  document.querySelectorAll('.rev').forEach(function(el){
    var w=el.offsetWidth+10,h=el.offsetHeight+6,ns='http://www.w3.org/2000/svg';
    var svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
    svg.setAttribute('width',w);svg.setAttribute('height',h);svg.style.left='-5px';svg.style.top='-3px';
    p.setAttribute('d',cloud(w,h,Math.max(4,h/5)));p.setAttribute('fill','none');p.setAttribute('stroke','#C21F17');p.setAttribute('stroke-width','1.6');
    p.setAttribute('transform','translate(0,0)');svg.appendChild(p);el.appendChild(svg);
  });
  var n=0;
  document.querySelectorAll('[data-fitx]').forEach(function(el){
    if(el.scrollWidth>el.clientWidth+2){el.classList.add('over');n++;}
  });
  document.querySelectorAll('[data-fit]').forEach(function(el){
    if(el.scrollHeight>el.clientHeight+2||el.scrollWidth>el.clientWidth+2){el.classList.add('over');n++;}
  });
  document.documentElement.setAttribute('data-overflow',String(n));
  document.documentElement.setAttribute('data-ready','1');
}
var want=['condensed 800 20px Archivo','600 12px Archivo','700 12px Archivo','500 12px Archivo','400 12px "Public Sans"','500 12px "Public Sans"','italic 400 12px "Public Sans"','400 12px "IBM Plex Mono"'];
Promise.all(want.map(function(f){return document.fonts.load(f).catch(function(){})})).then(function(){return document.fonts.ready}).then(function(){requestAnimationFrame(run)});
`;

export function documentHtml(inner, { guides = false, extraBody = '', title = 'yaniv_builds' } = {}) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="${FONTS}" rel="stylesheet">
<style>${CSS}</style></head><body class="${guides ? 'guides' : ''}">${inner}${extraBody}<script>${SCRIPT}</script></body></html>`;
}

// One piece on its own page, at export size.
export const pagePieceHtml = (spec, opts = {}) => documentHtml(piece(spec, 1), { ...opts, title: spec.id });

// Contact sheet with the grid-crop toggle (off by default).
export function previewHtml(specs, { scale = 0.3 } = {}) {
  const items = specs
    .map(
      (s) =>
        `<figure style="margin:0"><figcaption style="font:600 12px/1.3 Archivo,sans-serif;color:#121212;margin-bottom:6px">${esc(s.id)} <span style="font:400 11px 'IBM Plex Mono',monospace;color:#5A5954">${esc(s.template)}</span></figcaption>${piece(s, scale)}</figure>`,
    )
    .join('');
  const bar = `<label style="position:sticky;top:0;display:block;padding:10px 20px;background:#121212;color:#F7F6F1;font:600 13px Archivo,sans-serif;z-index:9"><input type="checkbox" onchange="document.body.classList.toggle('guides',this.checked)"> Show grid-crop box (3:4 for posts, centre band for Reel covers). Off in exports.</label>`;
  return documentHtml(`${bar}<main style="display:flex;flex-wrap:wrap;gap:28px;padding:24px 20px">${items}</main>`, { title: 'yaniv_builds kit' });
}
