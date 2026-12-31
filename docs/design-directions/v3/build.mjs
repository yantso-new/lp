// Builds the three static home page mockups. Run: node build.mjs
import { writeFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const dir = new URL(".", import.meta.url).pathname;
const size = {};
for (const f of readdirSync(dir + "img")) {
  const o = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", dir + "img/" + f]).toString();
  size[f.replace(/\.\w+$/, "")] = [/Width: (\d+)/.exec(o)[1], /Height: (\d+)/.exec(o)[1]];
}
const img = (n, alt, cls = "") => `<img src="img/${n}.webp" width="${size[n][0]}" height="${size[n][1]}" alt="${alt}"${cls ? ` class="${cls}"` : ""}>`;
const ph = (n, alt) => `<span class="ph">${img(n, alt)}</span>`;
const url = (s) => `https://www.yantso.com/work/${s}`;
const link = (s, inner, cls = "") => `<a href="${url(s)}" target="_blank" rel="noopener"${cls ? ` class="${cls}"` : ""}>${inner}</a>`;

const P = {
  eka: { name: "Eka", title: "Checking in a class when the signal drops", sum: "An Android app for yoga teachers to check people in and take payment, even when the signal drops.", role: "Product, design and build, 2025 to now", facts: [["Role", "Product, design and build"], ["Built with", "Expo, React Native, Convex and AI coding tools"], ["Status", "Android app ready for a two-teacher pilot"]] },
  concierge: { name: "Concierge", title: "An AI assistant that knows when to stay quiet", sum: "An AI assistant for rental guests that knows when to stay quiet.", role: "Product, design and build, 2026", facts: [["Role", "Product, design and build"], ["Built with", "Next.js, Convex and AI coding tools"], ["Status", "Closed beta, no paying hosts yet"]] },
  indiehost: { name: "IndieHost Builder", title: "A website for a rental home, from one link", sum: "Paste an Airbnb link and get a website for your rental home.", role: "Product, design and build, 2026", facts: [["Role", "Product, design and build"], ["Built with", "Next.js, Cloudflare and AI coding tools"], ["Status", "In development, not open to hosts yet"]] },
  "parcela-ja": { name: "Parcela Já", title: "Paying in instalments, with a queue behind you", sum: "Paying in instalments at a shop counter, from identity check to receipt.", role: "Sole product designer", facts: [["Role", "Sole product designer"], ["Product", "iOS and Android app"], ["Field", "Fintech, Portugal"]] },
  mobileodt: { name: "MobileODT", title: "Screening and treatment in a single visit", sum: "Cervical screening on a handheld device, and the portal where clinicians review it.", role: "Lead product designer, 2018 to 2019", facts: [["Role", "Lead product designer, 2018 to 2019"], ["Product", "Android device app and web portal"], ["Field", "Women’s health, AI"]] },
  "wix-payments": { name: "Wix Payments", title: "From a new store to a first payment", sum: "Helping merchants start taking payments, in the first version of Wix Payments.", role: "Lead UX designer, 2016 to 2017", facts: [["Role", "Lead UX designer, Payments, 2016 to 2017"], ["Product", "Merchant dashboard"], ["My part", "Payments onboarding"]] },
};
const alt = {
  "eka-door": "Class list with no signal: three people checked in, two waiting to send",
  "eka-date": "New class form with Tuesday and 18:00 chosen",
  "eka-paid": "Settle up sheet with everyone paid",
  "con-locked": "Guest home before check-in, later stages locked",
  "con-verify": "Checking a guest’s details against an existing stay",
  "con-open": "Guest home during the stay, everything open",
  "ih-coastal": "A rental website made with IndieHost Builder, Coastal template",
  "ih-sanctuary": "The same website in the Sanctuary template",
  "ih-noir": "The same website in the Noir template",
  "pj-home": "Home screen with search, categories and nearby stores",
  "pj-id": "Identity check introduction",
  "pj-wallet": "Transactions in progress and completed",
  eva: "Handheld MobileODT device with the captured images screen, clinical image blurred",
  "odt-desk": "Clinician portal on a desktop screen beside the handheld device, clinical image blurred",
  "wix-choose": "Screen where a merchant chooses how customers can pay",
  nanit: "Nanit camera beside its app, on the step for choosing a stand",
  fk: "Family Keeper screen for adding a child’s year of birth",
  hyper: "HyperAd list of generated ad scripts",
  yaniv: "Portrait of Yaniv Tsoref",
};
const p = (n) => ph(n, alt[n]);
const i = (n, c) => img(n, alt[n], c);
const intro = "I can take any one of these roles, or all three, depending on what the team needs. I understand how the parts of a product fit together, so I can decide what to make, design it and get it working with AI coding tools.";
const side = "18 years in product design, including payments at Wix and AI health tools at MobileODT and Diagnostic Robotics. Available now, remote from Portugal: full-time, part-time or contract.";
const jobs = [["Freelance", "Product design lead and design engineer", "2014–now"], ["Oinc", "Lead product designer, Web3", "2023–2024"], ["Diagnostic Robotics", "Senior product designer, AI healthcare", "2020–2022"], ["MobileODT", "Lead product designer, medical imaging", "2018–2019"], ["Nanit", "Senior product designer, connected devices", "2017–2018"], ["Wix", "Lead UX designer, Payments. Senior UX designer, Stores and CRM", "2016–2017"], ["Ted Arison Family Foundation", "Lead product designer", "2013–2014"], ["Basch Interactive, 888, Nana10", "Interaction and product design", "2008–2013"]];
const exp = `<dl class="exp">${jobs.map(([a, b, c]) => `<div><dt>${a}</dt><dd>${b}</dd><dd class="yr">${c}</dd></div>`).join("")}</dl>`;
const roles = [["Product manager", "I set the scope and decide what can wait. For Eka, I cut the first pilot to classes, check-ins and money owed, and left bookings and card payments for later."], ["Product designer", "I design flows, screens and every state in between, for web, mobile and medical devices. Much of my work has been in payments and health."], ["AI-assisted builder", "I turn designs into working products with AI coding tools. I know the stack well enough to choose it, question it and check the result."]];
const rolesHtml = `<div class="roles">${roles.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join("")}</div>`;
const statement = "Being part of the decision on how a product is built makes every design conversation after it faster.";
const bio = "I live in Lagos, Portugal, and work in English and Hebrew. I build with React, Next.js and AI coding tools. I have mentored designers at Designlab since 2019 and been in the Toptal network since 2022.";
const more = [["nanit", "cover", "Nanit", "Onboarding, setup and connection troubleshooting for an AI baby monitor."], ["fk", "one", "Family Keeper, Cybereason", "iOS app for keeping children safe online."], ["hyper", "wide", "HyperAd", "A web app that writes ad scripts with AI."]];
const moreHtml = `<div class="more">${more.map(([n, c, a, b]) => `<div><span class="tile ${c} t-${n}">${c === "one" ? p(n) : i(n)}</span><h3>${a}</h3><p>${b}</p></div>`).join("")}</div>`;
const nav = `<nav aria-label="Main"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav>`;
const foot = `<footer id="contact"><h2>Available now, remote from Portugal</h2><p class="mail"><a href="mailto:hello@yantso.com">hello@yantso.com</a><a href="https://www.linkedin.com/in/yanivtsoref/" target="_blank" rel="noopener">LinkedIn</a></p><small>Yaniv Tsoref, Lagos, Portugal</small></footer>`;

const base = `*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth;scroll-padding-top:72px;-webkit-text-size-adjust:100%}
body{margin:0;overflow-x:clip;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
img{display:block;max-width:100%;height:auto}h1,h2,h3,p,dl,dd,figure,ul{margin:0;padding:0;font-weight:400}h1,h2,h3{text-wrap:balance}p{text-wrap:pretty}
a{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}a:focus-visible,button:focus-visible{outline:2px solid currentColor;outline-offset:4px;border-radius:2px}
.exp .yr{text-align:right}.yr{font-variant-numeric:tabular-nums;white-space:nowrap}
.ph{display:block;flex:none;aspect-ratio:9/19.2;overflow:hidden;border-radius:9% / 4.3%;background:#fff}.ph img{width:100%;height:100%;object-fit:cover;object-position:top}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important;animation:none!important}}`;
const page = (file, title, font, css, body, js = "") => writeFileSync(dir + file, `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${title}</title><meta name="claude:search" content="A home page design mockup for a product designer's portfolio, with case studies, experience and contact.">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${font}&display=swap">
<style>
${base}
${css}
</style></head><body>
${body}
${js ? `<script>{\n${js}\n}</script>` : ""}</body></html>
`);

/* ---------- A: the current site, finished ---------- */
const card = (s, cls, media) => link(s, `<span class="tile ${cls}">${media}</span><span class="cap"><b>${P[s].name}</b><span class="role">${P[s].role}</span><span class="sum">${P[s].sum}</span></span>`, `card c-${s}`);
page("a.html", "A, Refined", "Inter+Tight:wght@400;500", `
:root{color-scheme:light;--g:clamp(16px,2.8vw,40px);--mut:#5a5e5e;--line:#d5d8d8}
::selection{background:#121313;color:#f3f4f4}
body{background:#f3f4f4;color:#121313;font:400 16px/1.45 "Inter Tight",system-ui,sans-serif;padding-inline:var(--g)}
header{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;margin-inline:calc(var(--g)*-1);padding:6px var(--g);background:#f3f4f4;font-weight:500}
nav{display:flex;gap:clamp(16px,2.2vw,32px)}header a{padding-block:12px;text-decoration:none}header a:hover{text-decoration:underline}
.hero{display:grid;grid-template-columns:repeat(12,1fr);gap:24px 16px;align-items:end;padding-block:clamp(48px,6.4vw,104px) clamp(36px,3.6vw,56px)}
h1{grid-column:1/8;font-size:clamp(44px,5.9vw,96px);font-weight:500;line-height:.96;letter-spacing:-.04em}
.hero div{grid-column:8/13;display:grid;gap:14px;font-size:17px;max-width:35em}.hero div p+p{color:var(--mut)}
section{padding-top:clamp(88px,10vw,168px)}
h2{font-size:clamp(28px,2.8vw,44px);font-weight:500;line-height:1.04;letter-spacing:-.03em;margin-bottom:clamp(24px,2.6vw,40px)}
.grid{display:grid;grid-template-columns:repeat(12,1fr);gap:clamp(48px,5vw,80px) 16px}
.card{text-decoration:none;grid-column:1/-1}.c-concierge,.c-mobileodt{grid-column:1/6}.c-indiehost,.c-wix-payments{grid-column:6/13}
.tile{display:flex;justify-content:center;overflow:hidden;border-radius:4px;background:#e4e5e5}
.cap{display:grid;grid-template-columns:1fr auto;gap:2px 16px;padding-top:14px}.cap b{font-weight:500;font-size:18px}.role,.sum{color:var(--mut)}.sum{grid-column:1/-1;max-width:36em}
.card:hover b{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.2em}
.trio{align-items:flex-start;height:clamp(290px,40vw,640px);gap:clamp(12px,4.4vw,72px);padding-top:clamp(28px,4.4vw,72px)}.trio .ph{width:clamp(130px,21vw,330px)}
.pair{height:clamp(360px,43vw,700px);gap:clamp(12px,1.8vw,28px);align-items:center}.pair .ph{width:min(41%,270px)}
.trio .ph,.pair .ph,.scr img,.dev img{transition:transform .7s cubic-bezier(.16,1,.3,1)}
@media(hover:hover){.card:hover .ph,.card:hover .scr img,.card:hover .dev img{transform:translateY(-10px)}.card:hover .ph:nth-child(2){transition-delay:.04s}.card:hover .ph:nth-child(3){transition-delay:.08s}}
.scr{height:clamp(360px,43vw,700px);align-items:center;padding-inline:clamp(16px,3.4vw,56px)}.scr img{width:100%;border-radius:4px}
.dev{height:clamp(360px,43vw,700px);align-items:center}.dev img{height:84%;width:auto}
.c-eka .tile{background:#dde3b4}.c-concierge .tile{background:#c5dede}.c-indiehost .tile{background:#e6c9a6}.c-parcela-ja .tile{background:#10324f}.c-mobileodt .tile{background:#d8d6ec}.c-wix-payments .tile{background:#c3d8e8}
.more{display:grid;grid-template-columns:repeat(3,1fr);gap:40px 16px}.more .tile{height:clamp(240px,27vw,430px);align-items:center}.more h3{font-weight:500;font-size:18px;margin-top:14px}.more p{color:var(--mut)}
.cover img{width:100%;height:100%;object-fit:cover}.one{background:#d9d8f1!important;align-items:flex-start!important;padding-top:32px}.one .ph{width:min(50%,210px)}.t-hyper{background:#dfe3ee;padding-inline:clamp(16px,1.8vw,28px)}.t-hyper img{border-radius:4px}
.row{display:grid;grid-template-columns:repeat(12,1fr);gap:0 16px}.row>h2{grid-column:1/5}.exp{grid-column:5/13}
.exp div{display:grid;grid-template-columns:4fr 6fr 6em;gap:0 16px;padding-block:15px;border-top:1px solid var(--line);font-size:18px}.exp div:last-child{border-bottom:1px solid var(--line)}dt,.roles h3{font-weight:500}.exp dd{color:var(--mut)}
.roles{display:grid;grid-template-columns:repeat(3,1fr);gap:40px 16px}.roles h3{font-size:20px;letter-spacing:-.01em;margin-bottom:10px}.roles p{color:var(--mut);max-width:25em;font-size:17px}
.about{align-items:end}.about img{grid-column:1/4;width:100%;border-radius:4px;filter:grayscale(1)}.about div{grid-column:5/13}.st{font-size:clamp(26px,3.3vw,52px);font-weight:500;line-height:1.06;letter-spacing:-.035em;text-wrap:balance}.bio{color:var(--mut);margin-top:28px;max-width:38em;font-size:17px}
footer{padding-block:clamp(104px,12vw,200px) 28px}footer h2{font-size:clamp(36px,5.9vw,96px);line-height:.98;letter-spacing:-.04em;max-width:10em;margin-bottom:32px}.mail{display:flex;flex-wrap:wrap;gap:4px 32px;font-size:clamp(20px,1.7vw,26px)}.mail a{padding-block:8px}.mail a:hover{text-decoration-thickness:2px}small{display:block;font-size:16px;color:var(--mut);margin-top:clamp(56px,7vw,112px)}
@media(max-width:1000px){.cap{grid-template-columns:1fr}.hero{align-items:start}}
@media(max-width:760px){.hero{padding-top:44px}h1,.hero div,.card,.row>h2,.exp,.about div{grid-column:1/-1!important}.cap{grid-template-columns:1fr}.sum{grid-row:auto}
.trio{height:auto;padding:28px 0 0;gap:12px;aspect-ratio:1/.84}.trio .ph{width:44%}.trio .ph:nth-child(3){display:none}.pair,.dev{height:400px}.pair .ph{width:43%}.scr{height:auto;padding:36px 16px}
.more,.roles{grid-template-columns:1fr}.more .tile{height:280px}.exp div{grid-template-columns:1fr auto}.exp dd:nth-of-type(1){grid-row:2;grid-column:1/-1}.about img{grid-column:1/8;margin-bottom:28px}.exp div{font-size:17px}}`,
`<header><a href="#">Yaniv Tsoref</a>${nav}</header><main>
<div class="hero"><h1>Product manager, designer and builder.</h1><div><p>${intro}</p><p>${side}</p></div></div>
<div id="work" class="grid">${card("eka", "trio", p("eka-door") + p("eka-date") + p("eka-paid"))}${card("concierge", "pair", p("con-verify") + p("con-open"))}${card("indiehost", "scr", i("ih-coastal"))}${card("parcela-ja", "trio", p("pj-home") + p("pj-id") + p("pj-wallet"))}</div>
<section><h2>Earlier work</h2><div class="grid">${card("mobileodt", "dev", i("eva"))}${card("wix-payments", "scr", i("wix-choose"))}</div></section>
<section><h2>More work</h2>${moreHtml}</section>
<section id="experience" class="row"><h2>Experience</h2>${exp}</section>
<section><h2>Where I fit in a team</h2>${rolesHtml}</section>
<section class="row about">${i("yaniv")}<div><p class="st">${statement}</p><p class="bio">${bio}</p></div></section>
</main>${foot}`);

/* ---------- B: one scene per project ---------- */
const media = {
  eka: [p("eka-door"), p("eka-door") + p("eka-paid"), "phones"],
  concierge: [p("con-verify"), p("con-verify") + p("con-open"), "phones"],
  indiehost: [i("ih-coastal"), i("ih-coastal"), "screen"],
  "parcela-ja": [p("pj-home"), p("pj-home") + p("pj-wallet"), "phones"],
  mobileodt: [i("eva"), i("eva"), "device"],
  "wix-payments": [i("wix-choose"), i("wix-choose"), "screen"],
};
const ks = Object.keys(P);
page("b.html", "B, Scenes", "Geist:wght@400;500", `
:root{color-scheme:light;--g:clamp(16px,2.8vw,40px)}::selection{background:#0a0a0a;color:#fff}
body{background:#fff;color:#0a0a0a;font:400 16px/1.5 Geist,system-ui,sans-serif}
.s-eka{--c:#f5cc62;--i:#17150c}.s-concierge{--c:#0b4f55;--i:#f2fbfa}.s-indiehost{--c:#dc9158;--i:#1d1007}.s-parcela-ja{--c:#0d2c49;--i:#f3f7fb}.s-mobileodt{--c:#c9c4ee;--i:#15112e}.s-wix-payments{--c:#1c5f9f;--i:#f5faff}
.top{min-height:100svh;display:flex;flex-direction:column;padding-inline:var(--g)}
header{display:flex;justify-content:space-between;padding-block:6px;font-weight:500}nav{display:flex;gap:clamp(16px,2.2vw,32px)}header a{padding-block:12px;text-decoration:none}header a:hover{text-decoration:underline}
.lead{display:grid;grid-template-columns:7fr 5fr;gap:24px 32px;align-items:end;padding-block:clamp(36px,4.4vw,72px) clamp(28px,3vw,48px)}
h1{font-size:clamp(42px,5.6vw,88px);font-weight:500;line-height:.98;letter-spacing:-.04em;max-width:9em}.lead p{max-width:36em}.lead p+p{margin-top:12px;color:#5b5b5b}
.spec{flex:1;display:flex;min-height:clamp(320px,44svh,560px);margin-inline:calc(var(--g)*-1)}
.spec a{flex:1 1 0;position:relative;overflow:hidden;background:var(--c);color:var(--i);text-decoration:none;transition:flex-grow .7s cubic-bezier(.16,1,.3,1)}
.spec b{position:absolute;left:16px;top:14px;font-weight:500}.spec .ph,.spec img:not(.ph img){position:absolute;top:60px;left:16px}.spec a .ph{width:clamp(168px,14.6vw,230px)}.spec .screen img:not(.ph img),.spec img.x{width:auto;height:clamp(230px,27vw,380px);max-width:none;border-radius:6px 0 0 6px}.spec .s-mobileodt img{height:clamp(300px,36vw,520px)!important;border-radius:0!important}
@media(hover:hover){.spec a:hover,.spec a:focus-visible{flex-grow:1.9}}.spec a:focus-visible{outline-offset:-6px}
.scene{background:var(--c);color:var(--i);display:grid;grid-template-columns:5fr 7fr;gap:32px clamp(24px,5vw,80px);padding:clamp(40px,5vw,80px) var(--g);overflow:hidden;align-items:center}
.scene ::selection{background:var(--i);color:var(--c)}
.txt{display:flex;flex-direction:column;align-self:stretch;justify-content:space-between;gap:40px}
.scene h2{font-size:clamp(36px,4.5vw,72px);font-weight:500;line-height:1;letter-spacing:-.035em}.txt .nm{font-size:18px;font-weight:500;margin-bottom:18px}.txt .sm{font-size:18px;max-width:30em;margin-top:24px}
.facts div{display:grid;grid-template-columns:6.5em 1fr;gap:12px;padding-block:9px;border-top:1px solid color-mix(in srgb,var(--i) 28%,transparent)}.facts dd{font-weight:500}
.go{display:inline-flex;align-items:center;gap:10px;align-self:flex-start;margin-top:20px;padding-block:10px;font-weight:500;font-size:18px}.go svg{transition:transform .4s cubic-bezier(.16,1,.3,1)}.go:hover svg{transform:translateX(6px)}
.art{display:flex;justify-content:center;align-items:center;gap:clamp(14px,2.6vw,40px);height:100%}.art.phones .ph{width:min(42%,320px,37svh)}.art.screen img{width:100%;border-radius:8px}.art.device img{height:min(80svh,760px);width:auto;max-height:100%}
@media(min-width:980px) and (min-height:680px){.scene{position:sticky;top:0;height:100svh}.art.phones .ph+.ph{transform:translateY(7%)}.art.phones .ph{margin-top:-4%}.art.device{height:calc(100svh - 120px)}}
.rest{position:relative;background:#fff;padding-inline:var(--g)}.rest section{padding-top:clamp(80px,9vw,150px)}
.rest h2,.rest .st{font-size:clamp(30px,3.6vw,56px);font-weight:500;line-height:1.02;letter-spacing:-.035em;margin-bottom:clamp(24px,3vw,44px)}
.more{display:grid;grid-template-columns:repeat(3,1fr);gap:40px 16px}.tile{display:flex;justify-content:center;align-items:center;overflow:hidden;border-radius:6px;height:clamp(250px,28vw,440px)}.cover img{width:100%;height:100%;object-fit:cover}.one{background:#5a55d6;align-items:flex-start;padding-top:32px}.one .ph{width:min(50%,210px)}.t-hyper{background:#141a24;padding-inline:clamp(16px,1.8vw,28px)}.t-hyper img{border-radius:6px}
.more h3{font-weight:500;font-size:18px;margin-top:14px}.more p,.exp dd,.roles p,.bio{color:#5b5b5b}
.exp div{display:grid;grid-template-columns:4fr 7fr 6em;gap:0 24px;align-items:baseline;padding-block:14px;border-top:1px solid #dcdcdc}.exp dt{font-weight:500;font-size:clamp(20px,2vw,30px);letter-spacing:-.025em}
.roles{display:grid;grid-template-columns:repeat(3,1fr);gap:40px 24px}.roles h3{font-size:20px;font-weight:500;margin-bottom:10px}.roles p{max-width:27em}
.about{display:grid;grid-template-columns:3fr 9fr;gap:clamp(24px,6vw,96px);align-items:end;padding-bottom:clamp(80px,9vw,150px)}.about img{width:100%;border-radius:6px;filter:grayscale(1)}.rest .st{margin-bottom:24px}.bio{max-width:38em}
footer{position:relative;background:#0a0a0a;color:#fafafa;padding:clamp(72px,8vw,136px) var(--g) 28px}footer h2{font-size:clamp(35px,5.6vw,88px);font-weight:500;line-height:1;letter-spacing:-.04em;max-width:10em}.mail{display:flex;flex-wrap:wrap;gap:4px 32px;margin-top:32px;font-size:clamp(20px,1.7vw,26px)}.mail a{padding-block:8px}small{display:block;font-size:16px;color:#a6a6a6;margin-top:clamp(56px,7vw,112px)}
@media(max-width:979px){.scene{grid-template-columns:1fr;padding-bottom:0;gap:36px}.txt{gap:28px}.art{height:auto;align-items:flex-start}.lead{align-items:start}.spec b{line-height:1.15}.art.phones{height:min(80vw,520px)}.art.phones .ph{width:min(44%,290px)}.art.screen{padding-bottom:44px}.art.device{height:min(120vw,680px)}.art.device img{height:auto;width:min(62%,340px);max-height:none}}
@media(max-width:760px){.top{min-height:0}.lead{grid-template-columns:1fr;padding-top:40px}.spec{display:grid;grid-template-columns:repeat(3,1fr)}.spec a{height:200px}.spec b{left:12px;top:10px;font-size:14px;line-height:1.15}.spec .ph,.spec img:not(.ph img){top:52px;left:12px}.spec a .ph{width:104px}.spec .screen img:not(.ph img),.spec img.x{height:120px}.spec .s-mobileodt img{height:210px!important}
.more,.roles,.about{grid-template-columns:1fr}.tile{height:280px}.about img{width:58%}.exp div{grid-template-columns:1fr auto}.exp dd:nth-of-type(1){grid-row:2;grid-column:1/-1}}`,
`<div class="top"><header><a href="#">Yaniv Tsoref</a>${nav}</header><div class="lead"><h1>Product manager, designer and builder.</h1><div><p>${intro}</p><p>${side}</p></div></div>
<div class="spec">${ks.map((k) => `<a class="s-${k} ${media[k][2]}" href="#${k}"><b>${P[k].name}</b>${media[k][0]}</a>`).join("")}</div></div>
<main><div id="work">${ks.map((k) => `<div id="${k}" class="mark"></div><article class="scene s-${k}"><div class="txt"><div><p class="nm">${P[k].name}</p><h2>${P[k].title}</h2><p class="sm">${P[k].sum}</p></div><div><dl class="facts">${P[k].facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>${link(k, `Read the case study <svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M0 6h18M13 1l5 5-5 5"/></svg>`, "go")}</div></div><div class="art ${media[k][2]}">${media[k][1]}</div></article>`).join("")}</div>
<div class="rest"><section><h2>More work</h2>${moreHtml}</section><section id="experience"><h2>Experience</h2>${exp}</section><section><h2>Where I fit in a team</h2>${rolesHtml}</section><section class="about">${i("yaniv")}<div><p class="st">${statement}</p><p class="bio">${bio}</p></div></section></div></main>${foot}`,
`document.querySelectorAll('.spec a').forEach(a=>a.addEventListener('click',e=>{const m=document.querySelector(a.getAttribute('href'));e.preventDefault();scrollTo({top:m.getBoundingClientRect().top+scrollY,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});history.replaceState(null,'',a.getAttribute('href'))}))`);

/* ---------- C: led by the three roles ---------- */
const ev = (s, h, t, m, cls = "") => `<article class="ev${cls ? " e-" + cls : ""}">${link(s, `<span class="shot ${cls}">${m}</span>`, "pic")}<div><h3>${h}</h3><p>${t}</p><p class="src">${link(s, P[s].name)}<span>${P[s].role}</span></p></div></article>`;
page("c.html", "C, Three roles", "Schibsted+Grotesk:wght@400;500;600", `
:root{color-scheme:light;--g:clamp(16px,2.8vw,40px);--mut:#615e57;--line:#dcd9d1}::selection{background:#171613;color:#f7f6f3}
body{background:#f7f6f3;color:#171613;font:400 16px/1.5 "Schibsted Grotesk",system-ui,sans-serif}
header{display:flex;justify-content:space-between;padding:6px var(--g);font-weight:500}nav{display:flex;gap:clamp(16px,2.2vw,32px)}header a{padding-block:12px;text-decoration:none}header a:hover{text-decoration:underline}
.hero{display:grid;grid-template-columns:4fr 8fr;gap:0 clamp(24px,4vw,64px);align-items:end;padding:clamp(24px,3vw,48px) var(--g) 0;border-bottom:1px solid var(--line)}
.hero img{width:100%;max-width:440px;mix-blend-mode:multiply;filter:grayscale(1) brightness(1.05) contrast(1.05);-webkit-mask:linear-gradient(#000 80%,transparent),linear-gradient(90deg,#000 86%,transparent);-webkit-mask-composite:source-in;mask:linear-gradient(#000 80%,transparent) intersect,linear-gradient(90deg,#000 86%,transparent)}
h1{font-size:clamp(44px,7.4vw,116px);font-weight:500;line-height:.98;letter-spacing:-.04em}h1 a{text-decoration-thickness:.035em;text-underline-offset:.13em;text-decoration-color:#bdb8ab;transition:text-decoration-color .3s}h1 a:hover{text-decoration-color:currentColor}
.hero .in{display:grid;grid-template-columns:1fr 1fr;gap:24px;padding-block:clamp(28px,3.4vw,56px) clamp(32px,3.6vw,56px)}.in p{max-width:32em}.in p+p{color:var(--mut)}
.ch{padding:clamp(72px,8vw,136px) var(--g)}.ch h2,.plain h2{font-size:clamp(36px,4.8vw,76px);font-weight:500;line-height:1;letter-spacing:-.04em}.ch .say{font-size:clamp(18px,1.45vw,22px);line-height:1.42;max-width:27em}
.ev h3{font-size:clamp(21px,1.75vw,27px);font-weight:500;line-height:1.15;letter-spacing:-.02em}.ev p{color:var(--mut);margin-top:10px;max-width:36em}.ev .src{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:14px;max-width:none}.src a{color:#171613;font-weight:500}
.shot{display:flex;justify-content:center;align-items:flex-start;overflow:hidden;border-radius:6px;background:#e8e5dd}.pic{display:block;border-radius:6px}.shot img{transition:scale .8s cubic-bezier(.16,1,.3,1)}@media(hover:hover){.pic:hover .shot img{scale:1.025}}
#manager{display:grid;grid-template-columns:4fr 8fr;gap:40px clamp(24px,4vw,64px)}#manager .hd{position:sticky;top:40px;align-self:start}#manager .say{margin-top:24px}.stack{display:grid;gap:clamp(40px,4.4vw,72px)}
.stack .ev{display:grid;grid-template-columns:1fr 1fr;gap:clamp(20px,2.6vw,40px);align-items:end}.stack .shot{height:clamp(340px,31vw,480px);padding-top:32px}.stack .ph{width:min(62%,250px)}.stack .land{align-items:center;padding:20px}.stack .land img{border-radius:4px}
#designer{background:#171613;color:#f7f6f3}#designer .hd{display:grid;grid-template-columns:7fr 5fr;gap:24px 40px;align-items:end;margin-bottom:clamp(36px,4.4vw,72px)}
#designer .say,#designer .ev p{color:#bcb7aa}#designer .src a{color:#f7f6f3}#designer .e-big .shot{background:none}.e-big img{width:100%;aspect-ratio:16/8.6;object-fit:cover;object-position:50% 46%}.e-big{margin-bottom:clamp(40px,4.4vw,72px)}.e-big>div{display:grid;grid-template-columns:7fr 5fr;gap:0 40px;padding-top:20px}.e-big h3{grid-row:1/3}.e-big p{margin-top:0}.e-big .src{margin-top:10px}
.two{display:grid;grid-template-columns:5fr 7fr;gap:40px 16px}.two .ev>div{padding-top:20px}.two .shot{height:clamp(360px,40vw,640px)}.two .pj{background:#17405f;gap:clamp(12px,1.6vw,24px);padding-top:clamp(28px,3.4vw,52px)}.two .pj .ph{width:min(42%,250px)}.two .wx{background:#2d5d7c;align-items:center;padding-inline:clamp(16px,3vw,48px)}.wx img{border-radius:4px}
#builder .hd{display:grid;grid-template-columns:7fr 5fr;gap:24px 40px;align-items:end;margin-bottom:clamp(32px,3.6vw,56px)}
.sw{display:grid;grid-template-columns:3fr 9fr;gap:24px clamp(24px,4vw,64px);align-items:end}.stage{display:grid;border-radius:6px;overflow:hidden}.stage img{grid-area:1/1;width:100%;opacity:0;clip-path:inset(0 0 0 100%);transition:clip-path .7s cubic-bezier(.16,1,.3,1),opacity 0s .7s}.stage img.on{opacity:1;clip-path:inset(0);z-index:1;transition:clip-path .7s cubic-bezier(.16,1,.3,1),opacity 0s}
.pick{display:grid;margin-top:24px}.pick button{font:inherit;font-size:18px;color:var(--mut);text-align:left;background:none;border:0;border-top:1px solid var(--line);padding:13px 0;cursor:pointer}.pick button:last-child{border-bottom:1px solid var(--line)}.pick button:hover,.pick [aria-pressed=true]{color:#171613}.pick [aria-pressed=true]{font-weight:600}
.pairs{display:grid;grid-template-columns:1fr 1fr;gap:40px clamp(24px,4vw,64px);margin-top:clamp(48px,5vw,80px)}.pairs .ev{border-top:1px solid var(--line);padding-top:20px}.pairs .pic{display:none}
.plain{padding:0 var(--g) clamp(80px,9vw,150px)}.plain h2{margin-bottom:clamp(24px,3vw,44px)}
.all a{display:grid;grid-template-columns:96px 3fr 6fr 7em;gap:0 24px;align-items:center;padding-block:12px;border-top:1px solid var(--line);text-decoration:none}.all li{list-style:none}.all li:last-child a,.all li:last-child>div{border-bottom:1px solid var(--line)}.all span.th{display:block;width:96px;height:64px;border-radius:4px;overflow:hidden;background:#e8e5dd}.all .th img{width:100%;height:100%;object-fit:cover;object-position:top}.all b{font-weight:500;font-size:clamp(20px,1.75vw,27px);letter-spacing:-.02em;line-height:1.15}.all .yr{text-align:right}.all i{font-style:normal;color:var(--mut)}.all a:hover b{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.16em}
.all div{display:grid;grid-template-columns:96px 3fr 6fr 7em;gap:0 24px;align-items:center;padding-block:12px;border-top:1px solid var(--line)}
.exp div{display:grid;grid-template-columns:calc(96px + 24px + 25%) 1fr 7em;gap:0 24px;padding-block:14px;border-top:1px solid var(--line)}.exp div:last-child{border-bottom:1px solid var(--line)}.exp dt{font-weight:500}.exp dd{color:var(--mut)}
.fin{padding:0 var(--g) clamp(80px,9vw,150px);display:grid;grid-template-columns:8fr 4fr;gap:28px clamp(24px,4vw,64px);align-items:end}.st{font-size:clamp(28px,3.6vw,56px);font-weight:500;line-height:1.05;letter-spacing:-.035em;text-wrap:balance}.bio{color:var(--mut)}
footer{background:#171613;color:#f7f6f3;padding:clamp(64px,7vw,120px) var(--g) 28px}footer h2{font-size:clamp(35px,6.4vw,104px);font-weight:500;line-height:1;letter-spacing:-.04em;max-width:10.5em}.mail{display:flex;flex-wrap:wrap;gap:4px 32px;margin-top:32px;font-size:clamp(20px,1.7vw,26px)}.mail a{padding-block:8px}small{display:block;font-size:16px;color:#aaa598;margin-top:clamp(48px,6vw,96px)}
@media(max-width:1000px){#manager{grid-template-columns:1fr}#manager .hd{position:static}.sw{grid-template-columns:1fr}.stage{order:-1}.two{grid-template-columns:1fr 1fr}#designer .hd,#builder .hd,.fin{align-items:start}}
@media(max-width:760px){.hero{grid-template-columns:1fr;border:0}.hero img{width:62%;margin-bottom:10px}.hero .in,.stack .ev,#designer .hd,#builder .hd,.e-big>div,.two,.pairs,.fin{grid-template-columns:1fr}.e-big h3{grid-row:auto}.e-big p{margin-top:10px}.e-big img{aspect-ratio:4/3}.two .shot{height:380px}.two .wx{height:auto;padding-block:32px}.stack .shot{height:360px}.stack .land{height:auto}
.all a,.all div{grid-template-columns:72px 1fr;gap:2px 16px}.all span.th{width:72px;height:72px;grid-row:1/3;align-self:start}.all i{grid-column:2}.all i.yr{display:none}.exp div{grid-template-columns:1fr auto}.exp dd:nth-of-type(1){grid-row:2;grid-column:1/-1}}`,
`<header><a href="#">Yaniv Tsoref</a>${nav}</header><main>
<div class="hero">${i("yaniv")}<div><h1><a href="#manager">Product manager</a>, <a href="#designer">designer</a> and <a href="#builder">builder</a>.</h1><div class="in"><p>${intro}</p><p>${side}</p></div></div></div>
<section class="ch" id="manager"><div class="hd"><h2>${roles[0][0]}</h2><p class="say">${roles[0][1]}</p></div><div class="stack">
${ev("eka", "Attendance first, bookings later", "The original plan had public booking pages and card payments. I cut the pilot to classes, check-ins and money owed. The rest waits until teachers show they use it.", p("eka-door"))}
${ev("concierge", "One price instead of three", "After comparing 13 competitors, I dropped the planned €29, €49 and €69 tiers for a flat €19 per property.", p("con-open"))}
${ev("indiehost", "Test the riskiest part first", "Nothing works if the app cannot read a listing, so that came first, on ten real listings. All ten came back with a title, a description and photos. The bar was eight.", i("ih-progress").replace("undefined", "Progress screen: steps on the left, questions about style, tone and language on the right"), "land")}</div></section>
<section class="ch" id="designer"><div class="hd"><h2>${roles[1][0]}</h2><p class="say">${roles[1][1]}</p></div>
${ev("mobileodt", "Notes on the image itself", "Clinicians mark findings directly on the image, so a note stays with the exact place it describes.", i("odt-desk"), "big")}
<div class="two">${ev("parcela-ja", "Three routes to the same payment", "New customers, returning customers without the app, and returning app users each get their own path at the till, with only the steps they need.", p("pj-home") + p("pj-wallet"), "pj")}${ev("wix-payments", "Ask about customers, not providers", "The first question is how customers should be able to pay. Wix then connects the providers that support it.", i("wix-choose"), "wx")}</div></section>
<section class="ch" id="builder"><div class="hd"><h2>${roles[2][0]}</h2><p class="say">${roles[2][1]}</p></div>
<div class="sw"><div class="ev"><h3>Changing the look is free</h3><p>Three templates share the same content, so a host can switch between them in under a third of a second, with no new AI cost.</p><div class="pick" role="group" aria-label="Template">${["Coastal", "Sanctuary", "Noir"].map((n, x) => `<button type="button" id="t-${n.toLowerCase()}" aria-pressed="${!x}">${n}</button>`).join("")}</div><p class="src">${link("indiehost", "IndieHost Builder")}<span>${P.indiehost.role}</span></p></div><div class="stage">${["ih-coastal", "ih-sanctuary", "ih-noir"].map((n, x) => i(n, x ? "" : "on")).join("")}</div></div>
<div class="pairs">${ev("concierge", "Testing the answers", "I test the assistant with scripted conversations, and a second AI model marks the replies. In May 2026 the guest side passed 144 of 162 checks and the host side 43 of 58. Every failure became a ticket.", "")}${ev("eka", "How I worked with AI", "I set the goal and the limits, and ask for two or three different options. I choose one, say what is wrong with it, and only then have it built. AI agents write most of the code, and changes come back as pull requests to review.", "")}</div></section>
<section class="plain" id="work"><h2>All work</h2><ul class="all">${[["eka", "eka-date"], ["concierge", "con-locked"], ["indiehost", "ih-sanctuary"], ["parcela-ja", "pj-home"], ["mobileodt", "odt-desk"], ["wix-payments", "wix-choose"]].map(([s, n]) => `<li>${link(s, `<span class="th">${img(n, "")}</span><b>${P[s].name}</b><i>${P[s].sum}</i><i class="yr">${(/\d{4}.*$/.exec(P[s].role) || [""])[0]}</i>`)}</li>`).join("")}${more.map(([n, , a, b]) => `<li><div><span class="th">${img(n, "")}</span><b>${a}</b><i>${b}</i><i class="yr"></i></div></li>`).join("")}</ul></section>
<section class="plain" id="experience"><h2>Experience</h2>${exp}</section>
<section class="fin"><p class="st">${statement}</p><p class="bio">${bio}</p></section></main>${foot}`,
`const b=[...document.querySelectorAll('.pick button')],s=[...document.querySelectorAll('.stage img')];b.forEach((x,n)=>x.addEventListener('click',()=>{b.forEach((y,m)=>y.setAttribute('aria-pressed',m===n));s.forEach((y,m)=>y.classList.toggle('on',m===n))}))`);
