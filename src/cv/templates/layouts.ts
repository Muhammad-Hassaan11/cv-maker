import type { Ctx, Parts } from './base.ts';
import { SIDE_SECTIONS, blocksFor, contactLink, contacts, headlineHtml, nameHtml, photoHtml } from './base.ts';

// The layouts. Each is built from a layout idea: a single column, a coloured band, a sidebar or a timeline.

const side = (s: string) => SIDE_SECTIONS.includes(s as never);
const main = (s: string) => !side(s);
const all = () => true;
const contactList = (ctx: Ctx) => contacts(ctx.cv).map(c => `<li><b>${c.label}</b><span dir="auto">${contactLink(c)}</span></li>`).join('');
const contactLine = (ctx: Ctx, sep: string) => contacts(ctx.cv).map(contactLink).join(`<i>${sep}</i>`);

export function classic(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  return {
    css: `
.page { padding: 15mm 17mm 13mm }
.hd { display: flex; gap: 6mm; align-items: flex-start; padding-bottom: 5mm }
.hd-text { flex: 1; min-width: 0 }
.name { font-size: 25pt; line-height: 1.12; font-weight: 700; color: #14171F }
.headline { font-size: 12pt; color: #3D4350; margin-top: 1mm }
.contact { font-size: 9.5pt; color: #3D4350; margin-top: 2.4mm }
.contact i { font-style: normal; color: var(--head); padding: 0 2mm }
.photo { width: 26mm; height: 26mm; border-radius: 3mm; object-fit: cover }
.main { flex: 1 }
.t { font-size: 13pt; letter-spacing: .08em; text-transform: uppercase; color: #14171F; margin: 0 0 2.2mm; padding-bottom: 1mm; border-bottom: 1.2px solid var(--head) }`,
    first: `<div class="page"><header class="hd"><div class="hd-text"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div><div class="contact">${contactLine(ctx, '·')}</div></div>${photoHtml(ctx, 'photo')}</header><div class="main"></div></div>`,
    next: `<div class="page"><div class="main"></div></div>`,
    main: blocksFor(ctx.cv, all, title), side: [],
  };
}

export function accentMinimal(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  return {
    css: `
.page { padding: 15mm 18mm 13mm }
.hd { text-align: center; padding-bottom: 6mm }
.photo { width: 24mm; height: 24mm; border-radius: 50%; object-fit: cover; margin-bottom: 3mm }
.name { font-size: 26pt; font-weight: 800; color: var(--head); line-height: 1.1; letter-spacing: -.01em }
.headline { font-size: 12pt; color: #3D4350; margin-top: 1.4mm }
.contact { font-size: 9.5pt; color: #3D4350; margin-top: 3mm; display: flex; justify-content: center; flex-wrap: wrap; gap: 1mm 0 }
.contact i { font-style: normal; color: var(--head); padding: 0 2.4mm }
.main { flex: 1 }
.t { font-size: 13pt; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--head); margin: 0 0 2.4mm }
.t::after { content: ''; display: block; width: 11mm; height: 0.8mm; background: var(--head); margin-top: 1mm; border-radius: 1mm }
.e-title { color: #14171F }`,
    first: `<div class="page"><header class="hd">${photoHtml(ctx, 'photo')}<div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div><div class="contact">${contactLine(ctx, '|')}</div></header><div class="main"></div></div>`,
    next: `<div class="page"><div class="main"></div></div>`,
    main: blocksFor(ctx.cv, all, title), side: [],
  };
}

export function headerBand(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  const sideTitle = (t: string) => `<h2 class="st">${t}</h2>`;
  const contact = contacts(ctx.cv).length ? `<section class="sec"><h2 class="st">Contact</h2><ul class="cl">${contactList(ctx)}</ul></section>` : '';
  return {
    css: `
.band { background: var(--fill); color: var(--on); padding: 12mm 16mm 10mm; display: flex; align-items: center; gap: 8mm }
.band-text { flex: 1; min-width: 0 }
.name { font-size: 25pt; font-weight: 800; line-height: 1.1 }
.headline { font-size: 12pt; margin-top: 1.4mm; opacity: .92 }
.photo { width: 32mm; height: 32mm; border-radius: 50%; object-fit: cover; border: 1.2mm solid var(--on) }
.row { flex: 1; display: flex; min-height: 0 }
.side { width: 64mm; background: var(--soft); padding: 8mm 7mm }
.main { flex: 1; padding: 8mm 14mm 10mm 9mm }
.t { font-size: 13pt; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--head); margin: 0 0 2.2mm }
.st { font-size: 12pt; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--head); margin: 0 0 1.8mm }
.cl { list-style: none } .cl li { padding: 0.6mm 0; overflow-wrap: anywhere } .cl b { display: block; font-size: 7.6pt; text-transform: uppercase; letter-spacing: .06em; color: #5B6270 }
.side .chips { flex-direction: column; gap: 1mm }`,
    first: `<div class="page"><header class="band"><div class="band-text"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div></div>${photoHtml(ctx, 'photo')}</header><div class="row"><aside class="side"></aside><div class="main"></div></div></div>`,
    next: `<div class="page"><div class="row"><aside class="side"></aside><div class="main"></div></div></div>`,
    main: blocksFor(ctx.cv, main, title), side: [contact, ...blocksFor(ctx.cv, side, sideTitle)].filter(Boolean),
  };
}

export function darkSidebar(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t"><i></i>${t}</h2>`;
  const sideTitle = (t: string) => `<h2 class="st">${t}</h2>`;
  const intro = `<section class="sec intro">${photoHtml(ctx, 'photo')}<div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div></section>`;
  const contact = contacts(ctx.cv).length ? `<section class="sec"><h2 class="st">Contact</h2><ul class="cl">${contactList(ctx)}</ul></section>` : '';
  return {
    css: `
.page { flex-direction: row }
.side { width: 70mm; background: var(--deep); color: #FFFFFF; padding: 13mm 8mm }
.main { flex: 1; padding: 13mm 14mm 11mm 10mm }
.photo { width: 36mm; height: 36mm; border-radius: 50%; object-fit: cover; display: block; margin: 0 auto 5mm; border: 1mm solid rgba(255,255,255,.85) }
.intro { padding-bottom: 6mm }
.name { font-size: 21pt; font-weight: 800; line-height: 1.12 }
.headline { font-size: 11pt; margin-top: 1.6mm; opacity: .9 }
.st { font-size: 12pt; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; margin: 0 0 2mm; padding-bottom: 1.2mm; border-bottom: 1px solid rgba(255,255,255,.35) }
.cl { list-style: none } .cl li { padding: 0.7mm 0; overflow-wrap: anywhere } .cl b { display: block; font-size: 7.6pt; text-transform: uppercase; letter-spacing: .06em; opacity: .75 }
.side .chips { flex-direction: column; gap: 1mm } .side .langs em { color: rgba(255,255,255,.75) }
.t { font-size: 13pt; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #14171F; margin: 0 0 2.4mm; display: flex; align-items: center; gap: 2.4mm }
.t i { width: 2.6mm; height: 2.6mm; background: var(--deep); border-radius: 0.6mm; display: inline-block }`,
    first: `<div class="page"><aside class="side"></aside><div class="main"></div></div>`,
    next: `<div class="page"><aside class="side"></aside><div class="main"></div></div>`,
    main: blocksFor(ctx.cv, main, title), side: [intro, contact, ...blocksFor(ctx.cv, side, sideTitle)].filter(Boolean),
  };
}

export function softSidebar(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  const intro = `<section class="sec intro">${photoHtml(ctx, 'photo')}<div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div>${contacts(ctx.cv).length ? `<ul class="cl">${contactList(ctx)}</ul>` : ''}</section>`;
  return {
    css: `
.page { flex-direction: row }
.side { width: 74mm; background: var(--soft); padding: 13mm 9mm }
.main { flex: 1; padding: 13mm 14mm 11mm 10mm }
.photo { width: 38mm; height: 38mm; border-radius: 50%; object-fit: cover; display: block; margin: 0 0 5mm }
.intro { padding-bottom: 5mm }
.name { font-size: 23pt; font-weight: 700; line-height: 1.1; color: #14171F }
.headline { font-size: 12pt; margin-top: 1.4mm; color: #3D4350 }
.cl { list-style: none; margin-top: 4mm } .cl li { padding: 0.7mm 0; overflow-wrap: anywhere } .cl b { display: block; font-size: 7.6pt; text-transform: uppercase; letter-spacing: .06em; color: #5B6270 }
.t { font-size: 13pt; font-weight: 700; color: var(--head); background: rgba(255,255,255,.65); text-align: center; padding: 1.2mm 2mm; border-radius: 1.2mm; margin: 0 0 2.4mm }
.main .t { background: var(--soft) }
.side .chips { flex-direction: column; gap: 1mm }`,
    first: `<div class="page"><aside class="side"></aside><div class="main"></div></div>`,
    next: `<div class="page"><aside class="side"></aside><div class="main"></div></div>`,
    main: blocksFor(ctx.cv, main, title), side: [intro, ...blocksFor(ctx.cv, side, title)],
  };
}

export function timeline(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t"><i></i>${t}</h2>`;
  const sideTitle = (t: string) => `<h2 class="st">${t}</h2>`;
  const contact = contacts(ctx.cv).length ? `<section class="sec"><h2 class="st">Details</h2><ul class="cl">${contacts(ctx.cv).map(c => `<li dir="auto">${contactLink(c)}</li>`).join('')}</ul></section>` : '';
  return {
    css: `
.page { padding: 13mm 15mm 11mm }
.hd { text-align: center; padding-bottom: 7mm }
.photo { width: 22mm; height: 22mm; border-radius: 3mm; object-fit: cover; margin-bottom: 3mm }
.name { font-size: 24pt; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #14171F; line-height: 1.15 }
.headline { font-size: 9.6pt; letter-spacing: .12em; text-transform: uppercase; color: var(--head); margin-top: 1.6mm }
.row { flex: 1; display: flex; gap: 8mm; min-height: 0 }
.side { width: 52mm; text-align: center }
.main { flex: 1 }
.st { font-size: 12pt; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; margin: 0 0 2mm }
.cl { list-style: none } .cl li { padding: 0.5mm 0; overflow-wrap: anywhere }
.side .chips { flex-direction: column; align-items: center; gap: 1mm } .side .langs li { justify-content: center; gap: 2mm }
.t { font-size: 13pt; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; margin: 0 0 2.4mm; display: flex; align-items: center; gap: 3mm }
.t i { width: 3mm; height: 3mm; border-radius: 50%; border: 0.6mm solid var(--head); background: #fff; display: inline-block; position: relative }
.main .sec { border-left: 0.5mm solid #1B1F2A; margin-left: 1.25mm; padding-left: 5mm }
.main .sec .t { margin-left: -6.75mm }
.main .entry { position: relative }
.main .entry::before { content: ''; position: absolute; left: -6.4mm; top: 1.4mm; width: 2.2mm; height: 2.2mm; border-radius: 50%; background: #fff; border: 0.5mm solid #1B1F2A }`,
    first: `<div class="page"><header class="hd">${photoHtml(ctx, 'photo')}<div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div></header><div class="row"><aside class="side"></aside><div class="main"></div></div></div>`,
    next: `<div class="page"><div class="row"><aside class="side"></aside><div class="main"></div></div></div>`,
    main: blocksFor(ctx.cv, main, title), side: [contact, ...blocksFor(ctx.cv, side, sideTitle)].filter(Boolean),
  };
}


// Small line icons for section titles in Compass and Gallery (inline SVG, prints offline).
const ICON: Record<string, string> = {
  Summary: 'M4 6h16M4 12h16M4 18h10', Education: 'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5', Experience: 'M4 8h16v11H4zM9 8V5h6v3',
  Projects: 'M3 6h7l2 2h9v11H3z', Certificates: 'M5 4h14v12H5zM9 20l3-3 3 3', Awards: 'M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM9 14l-2 7 5-3 5 3-2-7',
  Skills: 'M12 3l2.6 5.6 6 .7-4.5 4 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.5-4 6-.7z', Languages: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18c-3-3-3-15 0-18',
  Interests: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z', References: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 11h5M19.5 8.5v5',
};
const icon = (t: string) => `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[t] ?? 'M4 12h16'}"/></svg>`;

export function compass(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${icon(t)}<span>${t}</span></h2>`;
  return {
    css: `
.page { padding: 14mm 16mm 12mm }
.hd { display: flex; gap: 7mm; align-items: center; padding-bottom: 6mm }
.photo { width: 30mm; height: 30mm; object-fit: cover; border-radius: 1.5mm }
.hd-text { flex: 1; min-width: 0 }
.name { font-size: 26pt; font-weight: 800; line-height: 1.08; color: #14171F }
.headline { font-size: 12.5pt; color: var(--head); margin-top: 1.2mm }
.contact { display: flex; flex-wrap: wrap; gap: 1mm 5mm; font-size: 9.5pt; color: #3D4350; margin-top: 3mm }
.main { flex: 1 }
.t { display: flex; align-items: center; justify-content: center; gap: 2.4mm; background: #EEF0F3; color: #14171F; font-size: 13pt; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; padding: 1.6mm 3mm; border-radius: 1mm; margin: 0 0 2.6mm }
.t svg { color: var(--head) }
.sec-more { padding-top: 0 }`,
    first: `<div class="page"><header class="hd">${photoHtml(ctx, 'photo')}<div class="hd-text"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div><div class="contact">${contacts(ctx.cv).map(c => `<span dir="auto">${contactLink(c)}</span>`).join('')}</div></div></header><div class="main"></div></div>`,
    next: `<div class="page"><div class="main"></div></div>`,
    main: blocksFor(ctx.cv, all, title), side: [],
  };
}

export function gallery(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t"><b>${icon(t)}</b>${t}</h2>`;
  const frame = (inner: string) => `<div class="page"><div class="paper">${inner}</div></div>`;
  return {
    css: `
.page { background: var(--fill); padding: 8mm }
.paper { flex: 1; display: flex; flex-direction: column; min-height: 0; background: #fff; padding: 12mm 13mm 10mm }
.hd { display: flex; gap: 7mm; align-items: flex-start; padding-bottom: 6mm }
.hd-text { flex: 1; min-width: 0 }
.photo { width: 32mm; height: 32mm; object-fit: cover; border-radius: 2mm }
.name { font-size: 27pt; font-weight: 700; line-height: 1.08; color: #14171F; letter-spacing: -.01em }
.headline { font-size: 14pt; color: #3D4350; margin-top: 1mm }
.cl { list-style: none; margin-top: 3mm; font-size: 9pt } .cl li { display: flex; gap: 2.4mm; align-items: center; padding: 0.4mm 0 } .cl i { width: 1.8mm; height: 1.8mm; border-radius: 50%; background: var(--head); flex-shrink: 0 }
.main { flex: 1 }
.t { display: flex; align-items: center; gap: 3mm; font-size: 13pt; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: #14171F; margin: 0 0 2.4mm }
.t b { width: 7mm; height: 7mm; border-radius: 50%; background: var(--head); color: #fff; display: inline-flex; align-items: center; justify-content: center }`,
    first: frame(`<header class="hd"><div class="hd-text"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div>${contacts(ctx.cv).length ? `<ul class="cl">${contacts(ctx.cv).map(c => `<li dir="auto"><i></i>${contactLink(c)}</li>`).join('')}</ul>` : ''}</div>${photoHtml(ctx, 'photo')}</header><div class="main"></div>`),
    next: frame(`<div class="main"></div>`),
    main: blocksFor(ctx.cv, all, title), side: [],
  };
}

// Horizon: a dark band across the top with a large round photo and a light, wide-spaced name, a light
// sidebar (about, contact, skills, languages) and a main column whose entries hang on a dotted timeline.
const CONTACT_ICON: Record<string, string> = {
  Email: 'M3 6h18v12H3zM3 7l9 6 9-6', Phone: 'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z',
  Location: 'M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  LinkedIn: 'M4 9h4v11H4zM6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h4v1.6c.6-1 1.9-1.9 3.6-1.9 3 0 3.4 2 3.4 4.6V20h-4v-5.6c0-1.3 0-3-1.8-3S13 12.9 13 14.3V20h-3z',
  GitHub: 'M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21',
  Portfolio: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18c-3-3-3-15 0-18',
};
export function horizon(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${icon(t)}<span>${t === 'Summary' ? 'About me' : t}</span></h2>`;
  const ic = (label: string) => `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${CONTACT_ICON[label] ?? 'M4 12h16'}"/></svg>`;
  const contact = contacts(ctx.cv).length ? `<section class="sec"><h2 class="t">${icon('References')}<span>Contact</span></h2><ul class="cl">${contacts(ctx.cv).map(c => `<li><i>${ic(c.label)}</i><span dir="auto">${contactLink(c)}</span></li>`).join('')}</ul></section>` : '';
  const sideSection = (s: string) => s === 'summary' || side(s);
  const photo = photoHtml(ctx, 'photo');
  return {
    css: `
.top { position: relative; height: 70mm; flex-shrink: 0 }
.band { position: absolute; left: 0; right: 0; top: 14mm; height: 46mm; background: var(--deep) }
.photo { position: absolute; left: 8mm; top: 4mm; width: 62mm; height: 62mm; border-radius: 50%; object-fit: cover; border: 1.6mm solid #fff; background: #fff }
.who { position: absolute; top: 14mm; height: 46mm; right: 12mm; display: flex; flex-direction: column; justify-content: center; color: #fff }
.who.with-photo { left: 80mm } .who.no-photo { left: 14mm }
.name { font-size: 32pt; font-weight: 300; letter-spacing: .04em; text-transform: uppercase; line-height: 1.04 }
.headline { font-size: 11.5pt; margin-top: 2mm; opacity: .85; letter-spacing: .04em }
.row { flex: 1; display: flex; min-height: 0 }
.side { width: 78mm; background: #E4E4E8; padding: 6mm 8mm 10mm }
.main { flex: 1; padding: 6mm 13mm 10mm 10mm }
.page:not(:first-child) .side, .page:not(:first-child) .main { padding-top: 12mm }
.t { display: flex; align-items: center; gap: 2.4mm; font-size: 13pt; font-weight: 800; color: #1B1F2A; margin: 0 0 2.6mm }
.t svg { width: 5mm; height: 5mm; color: var(--deep) }
.side .summary { text-align: justify }
.cl { list-style: none } .cl li { display: flex; gap: 2.4mm; align-items: flex-start; padding: 0.8mm 0; overflow-wrap: anywhere } .cl i { color: var(--deep); padding-top: 0.6mm; flex-shrink: 0 }
.side .chips { flex-direction: column; gap: 1mm; padding-left: 4mm; list-style: disc }
.main .entry { position: relative; padding-left: 7mm }
.main .entry::before { content: ''; position: absolute; left: 0; top: 1.2mm; width: 3.6mm; height: 3.6mm; border-radius: 50%; background: var(--deep) }
.main .e-top { flex-direction: column-reverse; align-items: flex-start; gap: 0.4mm }
.main .e-date { font-size: 11.5pt; font-weight: 800; color: #1B1F2A }
.main .e-title { font-size: 10pt; text-transform: uppercase; letter-spacing: .02em }`,
    first: `<div class="page"><div class="top"><div class="band"></div>${photo}<div class="who ${photo ? 'with-photo' : 'no-photo'}"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div></div></div><div class="row"><aside class="side"></aside><div class="main"></div></div></div>`,
    next: `<div class="page"><div class="row"><aside class="side"></aside><div class="main"></div></div></div>`,
    main: blocksFor(ctx.cv, s => !sideSection(s), title),
    side: [...blocksFor(ctx.cv, s => s === 'summary', title), contact, ...blocksFor(ctx.cv, side, title)].filter(Boolean),
  };
}

// Ledger: one column of content with the section titles set in the left margin.
export function ledger(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  return {
    css: `
.page { padding: 15mm 16mm 13mm }
.hd { display: flex; gap: 6mm; align-items: center; padding-bottom: 7mm }
.hd-text { flex: 1; min-width: 0 }
.name { font-size: 28pt; font-weight: 300; line-height: 1.1; color: var(--head) }
.headline { font-size: 12pt; color: #3D4350; margin-top: 1mm }
.contact { font-size: 9.5pt; color: #3D4350; margin-top: 2.4mm }
.contact i { font-style: normal; color: var(--head); padding: 0 2mm }
.photo { width: 27mm; height: 27mm; border-radius: 50%; object-fit: cover }
.main { flex: 1 }
.sec { display: grid; grid-template-columns: 34mm minmax(0, 1fr); column-gap: 6mm; padding-bottom: 1.4mm }
.sec > * { grid-column: 2 }
.sec > .t { grid-column: 1; overflow-wrap: anywhere }
section.sec { border-top: 1px solid #CBD0D8; padding-top: 3mm }
.sec > :not(.t):not(.entry) { padding-bottom: 2.6mm }
.t { font-size: 11.5pt; font-weight: 700; line-height: 1.35; color: var(--head); margin: 0 }`,
    first: `<div class="page"><header class="hd"><div class="hd-text"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div><div class="contact">${contactLine(ctx, '·')}</div></div>${photoHtml(ctx, 'photo')}</header><div class="main"></div></div>`,
    next: `<div class="page"><div class="main"></div></div>`,
    main: blocksFor(ctx.cv, all, title), side: [],
  };
}

// Almanac: dates stand in their own column on the left, so the years can be scanned from top to bottom.
export function almanac(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t"><span>${t}</span></h2>`;
  return {
    css: `
.page { padding: 0 16mm 13mm; border-top: 5mm solid var(--fill) }
.page:not(:first-child) { padding-top: 10mm }
.hd { display: flex; gap: 8mm; align-items: center; padding: 10mm 0 7mm }
.hd-text { flex: 1; min-width: 0 }
.photo { width: 30mm; height: 30mm; object-fit: cover }
.name { font-size: 27pt; font-weight: 800; line-height: 1.08; color: #14171F }
.headline { font-size: 12.5pt; color: var(--head); margin-top: 1.2mm }
.contact { display: flex; flex-wrap: wrap; gap: 0.8mm 5mm; font-size: 9.5pt; color: #3D4350; margin-top: 2.6mm }
.main { flex: 1 }
.t { display: flex; align-items: center; gap: 4mm; font-size: 13pt; font-weight: 800; color: var(--head); margin: 0 0 2.4mm }
.t::before { content: ''; width: 32mm; height: 1.2mm; background: var(--fill); flex-shrink: 0 }
.sec > :not(.t) { margin-left: 36mm }
.entry { position: relative; min-height: 11mm }
.e-date { position: absolute; left: -36mm; top: 0.3mm; width: 32mm; white-space: normal; overflow-wrap: anywhere; text-align: right }`,
    first: `<div class="page"><header class="hd">${photoHtml(ctx, 'photo')}<div class="hd-text"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div><div class="contact">${contacts(ctx.cv).map(c => `<span dir="auto">${contactLink(c)}</span>`).join('')}</div></div></header><div class="main"></div></div>`,
    next: `<div class="page"><div class="main"></div></div>`,
    main: blocksFor(ctx.cv, all, title), side: [],
  };
}

// Harbour: the name opens a wide main column; a dark sidebar sits on the right.
export function harbour(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  const sideTitle = (t: string) => `<h2 class="st">${t}</h2>`;
  const photo = photoHtml(ctx, 'photo');
  const contact = contacts(ctx.cv).length ? `<section class="sec"><h2 class="st">Contact</h2><ul class="cl">${contactList(ctx)}</ul></section>` : '';
  return {
    css: `
.page { flex-direction: row }
.col { flex: 1; min-width: 0; display: flex; flex-direction: column; padding: 15mm 10mm 11mm 15mm }
.main { flex: 1 }
.side { width: 62mm; background: var(--deep); color: #FFFFFF; padding: 15mm 8mm 11mm }
.hd { padding-bottom: 7mm }
.name { font-size: 29pt; font-weight: 800; line-height: 1.05; color: #14171F }
.headline { font-size: 12.5pt; color: var(--head); margin-top: 1.8mm }
.photo { display: block; width: 46mm; height: 52mm; object-fit: cover; border-radius: 2mm }
.photo-box { padding-bottom: 6mm }
.t { font-size: 14pt; font-weight: 800; color: var(--head); margin: 0 0 2mm; padding-top: 2mm; border-top: 0.6mm solid var(--head) }
.st { font-size: 13pt; font-weight: 700; margin: 0 0 2mm }
.side .sec { padding-bottom: 6mm }
.cl { list-style: none } .cl li { padding: 0.8mm 0; overflow-wrap: anywhere } .cl b { display: block; font-size: 8.5pt; font-weight: 400; color: rgba(255,255,255,.8) }
.side .chips { flex-direction: column; gap: 1.2mm } .side .langs em { color: rgba(255,255,255,.8) }`,
    first: `<div class="page"><div class="col"><header class="hd"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div></header><div class="main"></div></div><aside class="side"></aside></div>`,
    next: `<div class="page"><div class="col"><div class="main"></div></div><aside class="side"></aside></div>`,
    main: blocksFor(ctx.cv, main, title), side: [photo && `<div class="photo-box">${photo}</div>`, contact, ...blocksFor(ctx.cv, side, sideTitle)].filter(Boolean),
  };
}

// Marker: one column; each title is a solid label, and the name faces the contact details.
export function marker(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t"><span>${t}</span></h2>`;
  return {
    css: `
.page { padding: 15mm 16mm 13mm }
.hd { display: flex; gap: 7mm; align-items: center; padding-bottom: 7mm }
.hd-text { flex: 1; min-width: 0 }
.photo { width: 28mm; height: 28mm; object-fit: cover; border-radius: 2mm }
.name { font-size: 28pt; font-weight: 800; line-height: 1.05; color: #14171F }
.headline { font-size: 12.5pt; color: #3D4350; margin-top: 1.6mm }
.cl { list-style: none; max-width: 66mm; font-size: 9.5pt; text-align: right } .cl li { padding: 0.3mm 0; overflow-wrap: anywhere }
.main { flex: 1 }
.t { font-size: 12pt; font-weight: 700; margin: 0 0 2.4mm; border-bottom: 0.5mm solid var(--fill); line-height: 1.3 }
.t span { display: inline-block; background: var(--fill); color: var(--on); padding: 0.9mm 4mm; border-radius: 1.2mm 1.2mm 0 0 }`,
    first: `<div class="page"><header class="hd">${photoHtml(ctx, 'photo')}<div class="hd-text"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div></div><ul class="cl">${contacts(ctx.cv).map(c => `<li dir="auto">${contactLink(c)}</li>`).join('')}</ul></header><div class="main"></div></div>`,
    next: `<div class="page"><div class="main"></div></div>`,
    main: blocksFor(ctx.cv, all, title), side: [],
  };
}

// Mosaic: white tiles on a tinted page, with skills as outlined tags.
export function mosaic(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  const contact = contacts(ctx.cv).length ? `<section class="sec"><h2 class="t">Contact</h2><ul class="cl">${contactList(ctx)}</ul></section>` : '';
  return {
    css: `
.page { background: var(--soft); padding: 9mm }
.hd { display: flex; align-items: center; gap: 7mm; background: var(--fill); color: var(--on); border-radius: 3mm; padding: 7mm 8mm; margin-bottom: 3mm }
.hd-text { flex: 1; min-width: 0 }
.photo { width: 29mm; height: 29mm; object-fit: cover; border-radius: 2mm }
.name { font-size: 26pt; font-weight: 800; line-height: 1.08 }
.headline { font-size: 12.5pt; margin-top: 1.2mm }
.row { flex: 1; display: flex; gap: 3mm; min-height: 0 }
.main { flex: 1 } .side { width: 62mm }
.sec { background: #fff; border-radius: 3mm; padding: 4mm 5mm; margin-bottom: 3mm }
.sec .entry { padding-bottom: 0 }
.t { font-size: 13pt; font-weight: 800; color: var(--head); margin: 0 0 1.8mm }
.cl { list-style: none } .cl li { padding: 0.7mm 0; overflow-wrap: anywhere } .cl b { display: block; font-size: 8.5pt; font-weight: 400; color: #5B6270 }
.chips { gap: 1.6mm } .chips li { border: 1px solid var(--head); border-radius: 1.4mm; padding: 0.4mm 2.2mm; font-size: 10pt; overflow-wrap: anywhere }`,
    first: `<div class="page"><header class="hd">${photoHtml(ctx, 'photo')}<div class="hd-text"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div></div></header><div class="row"><div class="main"></div><aside class="side"></aside></div></div>`,
    next: `<div class="page"><div class="row"><div class="main"></div><aside class="side"></aside></div></div>`,
    main: blocksFor(ctx.cv, main, title), side: [contact, ...blocksFor(ctx.cv, side, title)].filter(Boolean),
  };
}

// Brief: small type and tight spacing, for people who want everything on one page.
export function brief(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  return {
    css: `
body { font-size: 9.5pt; line-height: 1.32 }
.page { padding: 11mm 14mm 9mm }
.hd { display: flex; gap: 5mm; align-items: center; padding-bottom: 3.5mm }
.hd-text { flex: 1; min-width: 0 }
.photo { width: 20mm; height: 20mm; object-fit: cover; border-radius: 1.5mm }
.name { font-size: 21pt; font-weight: 800; line-height: 1.1; color: #14171F }
.name span.role { font-size: 12pt; font-weight: 400; color: var(--head); margin-left: 3mm }
.contact { font-size: 9pt; color: #3D4350; margin-top: 1mm }
.contact i { font-style: normal; color: var(--head); padding: 0 1.6mm }
.main { flex: 1 }
.sec { padding-bottom: 1.6mm }
.t { display: flex; align-items: center; gap: 3mm; font-size: 11.5pt; font-weight: 800; color: var(--head); margin: 0 0 1mm }
.t::after { content: ''; flex: 1; height: 0.3mm; background: var(--head) }
.entry { padding-bottom: 1.2mm }
.e-title { font-size: 10pt } .e-date, .e-sub { font-size: 9pt }
.entry ul { margin-top: 0.4mm } .entry li { margin: 0 }
.chips { gap: 0.6mm 4mm } .langs { display: flex; flex-wrap: wrap; gap: 0 8mm } .langs li { padding: 0 }`,
    first: `<div class="page"><header class="hd"><div class="hd-text"><div class="name"><span dir="auto">${nameHtml(ctx)}</span><span class="role" dir="auto">${headlineHtml(ctx)}</span></div><div class="contact">${contactLine(ctx, '·')}</div></div>${photoHtml(ctx, 'photo')}</header><div class="main"></div></div>`,
    next: `<div class="page"><div class="main"></div></div>`,
    main: blocksFor(ctx.cv, all, title), side: [],
  };
}

// Duet: two equal columns. Work and projects on the left; study, skills and the rest on the right.
export function duet(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  const left = (s: string) => ['summary', 'experience', 'projects', 'custom'].includes(s);
  return {
    css: `
.hd { display: flex; align-items: center; gap: 7mm; padding: 13mm 15mm 6mm }
.hd-text { flex: 1; min-width: 0 }
.photo { width: 30mm; height: 30mm; border-radius: 50%; object-fit: cover }
.name { font-size: 30pt; font-weight: 800; line-height: 1.05; color: var(--head) }
.headline { font-size: 13pt; color: #3D4350; margin-top: 1.4mm }
.strip { display: flex; flex-wrap: wrap; gap: 0.6mm 6mm; background: var(--fill); color: var(--on); font-size: 9.5pt; padding: 2.4mm 15mm }
.row { flex: 1; display: flex; min-height: 0; padding: 7mm 15mm 11mm }
.page:not(:first-child) .row { padding-top: 13mm }
.main, .side { flex: 1 1 0; min-width: 0 }
.main { padding-right: 6mm } .side { padding-left: 6mm; border-left: 0.3mm solid #CBD0D8 }
.t { font-size: 14pt; font-weight: 800; color: var(--head); margin: 0 0 2mm }
.e-top { flex-wrap: wrap; gap: 0 4mm } .e-sub { overflow-wrap: anywhere }
.chips { gap: 1.4mm } .chips li { background: var(--soft); border-radius: 1mm; padding: 0.5mm 2.2mm; font-size: 10pt }`,
    first: `<div class="page"><header class="hd"><div class="hd-text"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div></div>${photoHtml(ctx, 'photo')}</header>${contacts(ctx.cv).length ? `<div class="strip">${contacts(ctx.cv).map(c => `<span dir="auto">${contactLink(c)}</span>`).join('')}</div>` : ''}<div class="row"><div class="main"></div><div class="side"></div></div></div>`,
    next: `<div class="page"><div class="row"><div class="main"></div><div class="side"></div></div></div>`,
    main: blocksFor(ctx.cv, left, title), side: blocksFor(ctx.cv, s => !left(s), title),
  };
}

// Letterhead: a thin frame around the page, broken at the top by the name.
export function letterhead(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  return {
    css: `
.page { padding: 9mm }
.frame { flex: 1; min-height: 0; display: flex; flex-direction: column; border: 0.5mm solid var(--head); padding: 9mm 13mm 7mm }
.page:first-child .frame { margin-top: 9mm; padding-top: 0 }
.hd { text-align: center; padding-bottom: 6mm }
.name { width: fit-content; max-width: 150mm; margin: -7mm auto 0; background: #fff; padding: 0 7mm; font-size: 30pt; font-weight: 300; line-height: 1.1; color: var(--head) }
.photo { display: block; width: 27mm; height: 27mm; border-radius: 50%; object-fit: cover; margin: 4mm auto 0 }
.headline { font-size: 12.5pt; color: #3D4350; margin-top: 2.4mm }
.contact { font-size: 9.5pt; color: #3D4350; margin-top: 1.6mm }
.contact i { font-style: normal; color: var(--head); padding: 0 2mm }
.main { flex: 1 }
.t { display: flex; align-items: center; gap: 4mm; font-size: 13.5pt; font-weight: 700; color: var(--head); margin: 0 0 2mm }
.t::before, .t::after { content: ''; flex: 1; height: 0.25mm; background: #BFC5CF }
.sec-summary .summary { text-align: center } .chips { justify-content: center } .langs { display: flex; justify-content: center; flex-wrap: wrap; gap: 0 10mm }`,
    first: `<div class="page"><div class="frame"><header class="hd"><div class="name" dir="auto">${nameHtml(ctx)}</div>${photoHtml(ctx, 'photo')}<div class="headline" dir="auto">${headlineHtml(ctx)}</div><div class="contact">${contactLine(ctx, '·')}</div></header><div class="main"></div></div></div>`,
    next: `<div class="page"><div class="frame"><div class="main"></div></div></div>`,
    main: blocksFor(ctx.cv, all, title), side: [],
  };
}

// Slant: a coloured header cut on a diagonal, with a large photo over the edge.
export function slant(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  const photo = photoHtml(ctx, 'photo');
  const contact = contacts(ctx.cv).length ? `<section class="sec"><h2 class="t">Contact</h2><ul class="cl">${contactList(ctx)}</ul></section>` : '';
  return {
    css: `
.top { position: relative; height: 66mm; flex-shrink: 0 }
.cut { position: absolute; inset: 0; background: var(--fill); clip-path: polygon(0 0, 100% 0, 100% 52%, 0 100%) }
.who { position: absolute; left: 15mm; right: 15mm; top: 11mm; color: var(--on) }
.who.with-photo { right: 70mm }
.name { font-size: 31pt; font-weight: 800; line-height: 1.04 }
.headline { font-size: 13pt; margin-top: 2mm }
.photo { position: absolute; right: 15mm; top: 12mm; width: 47mm; height: 47mm; border-radius: 50%; object-fit: cover; border: 1.4mm solid #fff; background: #fff }
.row { flex: 1; display: flex; min-height: 0; padding: 3mm 15mm 11mm }
.page:not(:first-child) .row { padding-top: 13mm }
.main { flex: 1; padding-right: 9mm } .side { width: 50mm }
.t { font-size: 14pt; font-weight: 800; color: var(--head); margin: 0 0 2mm }
.side .sec { padding-bottom: 6mm }
.cl { list-style: none; font-size: 9.5pt } .cl li { padding: 0.8mm 0; overflow-wrap: anywhere } .cl b { display: block; font-size: 8.5pt; font-weight: 400; color: #5B6270 }
.side .chips { flex-direction: column; gap: 1mm }`,
    first: `<div class="page"><div class="top"><div class="cut"></div><div class="who${photo ? ' with-photo' : ''}"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div></div>${photo}</div><div class="row"><div class="main"></div><aside class="side"></aside></div></div>`,
    next: `<div class="page"><div class="row"><div class="main"></div><aside class="side"></aside></div></div>`,
    main: blocksFor(ctx.cv, main, title), side: [contact, ...blocksFor(ctx.cv, side, title)].filter(Boolean),
  };
}

// Rail: a coloured strip down the left edge that carries an icon for each section.
export function rail(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t"><b>${icon(t)}</b>${t}</h2>`;
  return {
    css: `
.page { padding: 14mm 16mm 12mm 0; background: linear-gradient(to right, var(--deep) 17mm, #fff 17mm) }
.hd { display: flex; gap: 7mm; align-items: center; padding: 0 0 7mm 26mm }
.hd-text { flex: 1; min-width: 0 }
.photo { width: 31mm; height: 31mm; object-fit: cover; border-radius: 2mm }
.name { font-size: 29pt; font-weight: 700; line-height: 1.06; color: #14171F }
.headline { font-size: 12.5pt; color: var(--head); margin-top: 1.2mm }
.contact { display: flex; flex-wrap: wrap; gap: 0.8mm 5mm; font-size: 9.5pt; color: #3D4350; margin-top: 2.6mm }
.main { flex: 1 }
.sec { padding-left: 26mm }
.t { position: relative; font-size: 14pt; font-weight: 700; color: var(--head); margin: 0 0 1.8mm; line-height: 8mm }
.t b { position: absolute; left: -21.5mm; top: 0; width: 8mm; height: 8mm; border-radius: 50%; background: #fff; color: var(--deep); display: flex; align-items: center; justify-content: center }`,
    first: `<div class="page"><header class="hd"><div class="hd-text"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div><div class="contact">${contacts(ctx.cv).map(c => `<span dir="auto">${contactLink(c)}</span>`).join('')}</div></div>${photoHtml(ctx, 'photo')}</header><div class="main"></div></div>`,
    next: `<div class="page"><div class="main"></div></div>`,
    main: blocksFor(ctx.cv, all, title), side: [],
  };
}

const contactBlock = (ctx: Ctx, title: (t: string) => string) => contacts(ctx.cv).length ? `<section class="sec sec-contact">${title('Contact')}<ul class="cl">${contactList(ctx)}</ul></section>` : '';
const who = (ctx: Ctx, cls = '') => `<div class="who ${cls}"><div class="name" dir="auto">${nameHtml(ctx)}</div><div class="headline" dir="auto">${headlineHtml(ctx)}</div></div>`;
const CL = `.cl { list-style: none; font-size: 9.5pt } .cl li { padding: 0.8mm 0; overflow-wrap: anywhere } .cl b { display: block; font-size: 8.5pt; font-weight: 400; opacity: .85 }`;

// Bento: the header itself is tiles (photo, name, contact), above a grid of cards.
export function bento(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  return {
    css: `
.page { background: #ECEEF1; padding: 8mm }
.hd { display: flex; gap: 3mm; min-height: 52mm; flex-shrink: 0; margin-bottom: 3mm }
.photo { width: 52mm; height: 52mm; object-fit: cover; border-radius: 4mm }
.who { flex: 1; min-width: 0; background: var(--deep); color: #fff; border-radius: 4mm; padding: 6mm 7mm; display: flex; flex-direction: column; justify-content: flex-end }
.name { font-size: 27pt; font-weight: 800; line-height: 1.05 } .headline { font-size: 12pt; margin-top: 1.6mm }
.photo + .who .name { font-size: 21pt }
.reach { width: 52mm; background: var(--fill); color: var(--on); border-radius: 4mm; padding: 5mm 6mm; display: flex; flex-direction: column; justify-content: center; font-size: 9.5pt; gap: 1.2mm; overflow-wrap: anywhere }
.row { flex: 1; display: flex; gap: 3mm; min-height: 0 }
.side { width: 52mm } .main { flex: 1 }
.sec { background: #fff; border-radius: 4mm; padding: 4mm 5.5mm; margin-bottom: 3mm } .sec .entry { padding-bottom: 0 }
.t { font-size: 13pt; font-weight: 800; color: var(--head); margin: 0 0 1.8mm }
.side .sec-skills { background: var(--soft) }
.chips { gap: 1.5mm } .chips li { background: #fff; border-radius: 1.4mm; padding: 0.6mm 2.2mm; font-size: 10pt; overflow-wrap: anywhere } .sec-interests .chips li { background: var(--soft) }`,
    first: `<div class="page"><header class="hd">${photoHtml(ctx, 'photo')}${who(ctx)}${contacts(ctx.cv).length ? `<div class="reach">${contacts(ctx.cv).map(c => `<span dir="auto">${contactLink(c)}</span>`).join('')}</div>` : ''}</header><div class="row"><aside class="side"></aside><div class="main"></div></div></div>`,
    next: `<div class="page"><div class="row"><aside class="side"></aside><div class="main"></div></div></div>`,
    main: blocksFor(ctx.cv, main, title), side: blocksFor(ctx.cv, side, title),
  };
}

// Pebble: soft tinted cards with large corners on white paper, and filled skill pills.
export function pebble(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  return {
    css: `
.page { padding: 11mm 12mm 9mm }
.hd { display: flex; align-items: center; gap: 8mm; padding: 0 3mm 7mm }
.photo { width: 38mm; height: 38mm; border-radius: 12mm; object-fit: cover }
.who { flex: 1; min-width: 0 }
.name { font-size: 32pt; font-weight: 800; line-height: 1.04; color: var(--head) } .headline { font-size: 13pt; color: #3D4350; margin-top: 1.6mm }
.row { flex: 1; display: flex; gap: 4mm; min-height: 0 }
.main { flex: 1 } .side { width: 60mm }
.sec { background: var(--soft); border-radius: 6mm; padding: 4.5mm 6mm; margin-bottom: 3mm } .sec .entry { padding-bottom: 0 }
.e-sub, .e-date, .langs em { color: #4A505C }
.t { font-size: 14pt; font-weight: 800; color: var(--head); margin: 0 0 1.8mm }
.sec-contact { background: var(--deep); color: #fff } .sec-contact .t { color: #fff }
${CL}
.chips { gap: 1.6mm } .chips li { background: var(--fill); color: var(--on); border-radius: 4mm; padding: 0.7mm 3mm; font-size: 10pt; overflow-wrap: anywhere }`,
    first: `<div class="page"><header class="hd">${photoHtml(ctx, 'photo')}${who(ctx)}</header><div class="row"><div class="main"></div><aside class="side"></aside></div></div>`,
    next: `<div class="page"><div class="row"><div class="main"></div><aside class="side"></aside></div></div>`,
    main: blocksFor(ctx.cv, main, title), side: [contactBlock(ctx, title), ...blocksFor(ctx.cv, side, title)].filter(Boolean),
  };
}

// Terrace: a deep colour fills the top of the page and outlined white cards climb over its edge.
export function terrace(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${icon(t === 'Contact' ? 'References' : t)}${t}</h2>`;
  return {
    css: `
.page { padding: 11mm 12mm 9mm }
.page:first-child { background: linear-gradient(to bottom, var(--deep) 84mm, #fff 84mm) }
.hd { display: flex; align-items: center; gap: 8mm; height: 42mm; flex-shrink: 0; margin-bottom: 7mm; color: #fff }
.photo { width: 40mm; height: 40mm; border-radius: 50%; object-fit: cover; border: 1.2mm solid #fff }
.who { flex: 1; min-width: 0 }
.name { font-size: 32pt; font-weight: 300; line-height: 1.05 } .headline { font-size: 13pt; margin-top: 1.8mm }
.row { flex: 1; display: flex; gap: 4mm; min-height: 0 }
.side { width: 60mm } .main { flex: 1 }
.sec { background: #fff; border: 0.3mm solid #C9CED6; border-radius: 2mm; padding: 4mm 5mm; margin-bottom: 3mm } .sec .entry { padding-bottom: 0 }
.t { display: flex; align-items: center; gap: 2.4mm; font-size: 13.5pt; font-weight: 700; color: var(--head); margin: 0 0 1.8mm }
${CL}
.chips { gap: 1.4mm } .chips li { background: var(--soft); border-radius: 1mm; padding: 0.6mm 2.2mm; font-size: 10pt; overflow-wrap: anywhere }`,
    first: `<div class="page"><header class="hd">${photoHtml(ctx, 'photo')}${who(ctx)}</header><div class="row"><aside class="side"></aside><div class="main"></div></div></div>`,
    next: `<div class="page"><div class="row"><aside class="side"></aside><div class="main"></div></div></div>`,
    main: blocksFor(ctx.cv, main, title), side: [contactBlock(ctx, title), ...blocksFor(ctx.cv, side, title)].filter(Boolean),
  };
}

const SHAPE_CSS = `
.top { position: relative; flex-shrink: 0 }
.top > svg { position: absolute; left: 0; top: 0; width: 100%; height: 100% }
.who { position: absolute }
.photo { position: absolute; object-fit: cover; border-radius: 50%; border: 1.4mm solid #fff; background: #fff }
.row { flex: 1; display: flex; min-height: 0; padding: 3mm 15mm 11mm }
.page:not(:first-child) .row { padding-top: 13mm }
.t { font-size: 14pt; font-weight: 800; color: var(--head); margin: 0 0 2mm }
.side .sec { padding-bottom: 6mm }
${CL}
.side .chips { flex-direction: column; gap: 1mm }`;
function shaped(ctx: Ctx, svg: string, css: string, sideFirst: boolean): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  const photo = photoHtml(ctx, 'photo');
  const cols = sideFirst ? '<aside class="side"></aside><div class="main"></div>' : '<div class="main"></div><aside class="side"></aside>';
  return {
    css: SHAPE_CSS + css,
    first: `<div class="page"><div class="top"><svg viewBox="0 0 210 80" preserveAspectRatio="none" aria-hidden="true">${svg}</svg>${who(ctx, photo ? 'with-photo' : '')}${photo}</div><div class="row">${cols}</div></div>`,
    next: `<div class="page"><div class="row">${cols}</div></div>`,
    main: blocksFor(ctx.cv, main, title), side: [contactBlock(ctx, title), ...blocksFor(ctx.cv, side, title)].filter(Boolean),
  };
}

// Wave: a flowing curved header with the photo on the left.
export const wave = (ctx: Ctx) => shaped(ctx,
  '<path d="M0 0H210V60C165 48 135 90 78 77C45 69 25 63 0 72Z" style="fill:var(--soft)"/><path d="M0 0H210V52C165 41 130 80 76 68C45 61 22 56 0 64Z" style="fill:var(--fill)"/>', `
.top { height: 76mm }
.photo { left: 15mm; top: 13mm; width: 48mm; height: 48mm }
.who { left: 15mm; right: 15mm; top: 14mm; color: var(--on) } .who.with-photo { left: 72mm } .who.with-photo .name { font-size: 26pt }
.name { font-size: 29pt; font-weight: 800; line-height: 1.04 } .headline { font-size: 12.5pt; margin-top: 1.6mm }
.side { width: 50mm } .main { flex: 1; padding-left: 9mm }`, true);

// Summit: a centred header that comes to a point, with the photo sitting on the tip.
export const summit = (ctx: Ctx) => shaped(ctx, '<path d="M0 0H210V42L105 70L0 42Z" style="fill:var(--fill)"/>', `
.top { height: 62mm } .top:has(.photo) { height: 84mm }
.who { left: 20mm; right: 20mm; top: 9mm; text-align: center; color: var(--on) }
.name { font-size: 29pt; font-weight: 800; line-height: 1.04 } .headline { font-size: 12.5pt; margin-top: 1.4mm }
.who.with-photo .name { font-size: 25pt }
.photo { left: 84mm; top: 38mm; width: 42mm; height: 42mm }
.main { flex: 1; padding-right: 9mm } .side { width: 50mm }`, false);

// Facet: two overlapping diagonal planes, with a square photo at the right edge.
export const facet = (ctx: Ctx) => shaped(ctx,
  '<path d="M0 0H210V78L0 44Z" style="fill:var(--soft)"/><path d="M0 0H210V30L0 74Z" style="fill:var(--deep)"/>', `
.top { height: 70mm }
.photo { right: 15mm; top: 13mm; width: 44mm; height: 50mm; border-radius: 3mm }
.who { left: 15mm; right: 55mm; top: 9mm; color: #fff } .who.with-photo { right: 84mm }
.name { font-size: 25pt; font-weight: 300; line-height: 1.04 } .headline { font-size: 12pt; margin-top: 1.4mm }
.main { flex: 1; padding-right: 9mm } .side { width: 50mm }`, false);

// Dusk: white cards on a page filled with the deep accent colour.
export function dusk(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${t}</h2>`;
  return {
    css: `
.page { background: var(--deep); padding: 10mm }
.hd { display: flex; align-items: center; gap: 8mm; color: #fff; padding: 2mm 3mm 8mm }
.who { flex: 1; min-width: 0 }
.photo { width: 40mm; height: 40mm; border-radius: 4mm; object-fit: cover }
.name { font-size: 31pt; font-weight: 800; line-height: 1.04 } .headline { font-size: 13pt; margin-top: 1.6mm }
.row { flex: 1; display: flex; gap: 3mm; min-height: 0 }
.main { flex: 1 } .side { width: 58mm }
.sec { background: #fff; border-radius: 2.5mm; padding: 4mm 5.5mm; margin-bottom: 3mm } .sec .entry { padding-bottom: 0 }
.side .sec { background: var(--soft) } .side .langs em { color: #4A505C }
.t { font-size: 13.5pt; font-weight: 800; color: var(--head); margin: 0 0 1.8mm }
${CL}
.side .chips { flex-direction: column; gap: 1mm }`,
    first: `<div class="page"><header class="hd">${who(ctx)}${photoHtml(ctx, 'photo')}</header><div class="row"><div class="main"></div><aside class="side"></aside></div></div>`,
    next: `<div class="page"><div class="row"><div class="main"></div><aside class="side"></aside></div></div>`,
    main: blocksFor(ctx.cv, main, title), side: [contactBlock(ctx, title), ...blocksFor(ctx.cv, side, title)].filter(Boolean),
  };
}

// Shelf: full-width cards in one column, each with its title on a tinted top.
export function shelf(ctx: Ctx): Parts {
  const title = (t: string) => `<h2 class="t">${icon(t)}${t}</h2>`;
  return {
    css: `
.page { padding: 11mm 13mm 9mm }
.hd { display: flex; align-items: center; gap: 7mm; border-radius: 3mm; background: var(--fill); color: var(--on); padding: 6mm 7mm; margin-bottom: 4mm }
.who { flex: 1; min-width: 0 }
.photo { width: 32mm; height: 32mm; border-radius: 50%; object-fit: cover }
.name { font-size: 27pt; font-weight: 800; line-height: 1.05 } .headline { font-size: 12.5pt; margin-top: 1.2mm }
.reach { max-width: 60mm; font-size: 9.5pt; display: flex; flex-direction: column; gap: 0.8mm; overflow-wrap: anywhere }
.main { flex: 1 }
.sec { border: 0.3mm solid #C9CED6; border-radius: 3mm; padding: 3mm 6mm; margin-bottom: 2.6mm; overflow: hidden } .sec .entry { padding-bottom: 0 }
.t { display: flex; align-items: center; gap: 2.4mm; font-size: 13pt; font-weight: 700; color: var(--head); background: var(--soft); margin: -3mm -6mm 2.6mm; padding: 1.5mm 6mm }
.langs { display: flex; flex-wrap: wrap; gap: 0 10mm }`,
    first: `<div class="page"><header class="hd">${photoHtml(ctx, 'photo')}${who(ctx)}${contacts(ctx.cv).length ? `<div class="reach">${contacts(ctx.cv).map(c => `<span dir="auto">${contactLink(c)}</span>`).join('')}</div>` : ''}</header><div class="main"></div></div>`,
    next: `<div class="page"><div class="main"></div></div>`,
    main: blocksFor(ctx.cv, all, title), side: [],
  };
}

// Orbit: rings in the top right corner, with the photo in the centre ring.
export const orbit = (ctx: Ctx) => shaped(ctx,
  '<circle cx="174" cy="31" r="48" style="fill:var(--soft)"/><circle cx="174" cy="31" r="38" style="fill:var(--fill)"/>', `
.top { height: 80mm; margin-bottom: 3mm }
.photo { left: 148mm; top: 5mm; width: 52mm; height: 52mm }
.who { left: 15mm; width: 94mm; top: 20mm }
.name { font-size: 32pt; font-weight: 800; line-height: 1.04; color: var(--head) } .headline { font-size: 13pt; margin-top: 2mm; color: #3D4350 }
.main { flex: 1; padding-right: 9mm } .side { width: 50mm }`, false);

// Stride: three slanted bars step across the header beside the name.
export const stride = (ctx: Ctx) => shaped(ctx,
  '<path d="M112 0H140L118 80H90Z" style="fill:var(--soft)"/><path d="M144 0H168L146 80H122Z" style="fill:var(--fill)"/><path d="M172 0H210V80H150Z" style="fill:var(--deep)"/>', `
.top { height: 62mm; margin-bottom: 6mm }
.photo { right: 13mm; top: 9mm; width: 44mm; height: 44mm }
.who { left: 15mm; width: 80mm; top: 0; height: 62mm; display: flex; flex-direction: column; justify-content: center }
.name { font-size: 28pt; font-weight: 800; line-height: 1.04; color: #14171F } .headline { font-size: 12.5pt; margin-top: 1.8mm; color: var(--head) }
.main { flex: 1; padding-left: 9mm } .side { width: 50mm }`, true);
