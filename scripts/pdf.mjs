#!/usr/bin/env node
/**
 * PDF ke stažení: vzorová nabídka, smlouva A, smlouva B, vzor usnesení, kontrolní seznam přechodu a příručky.
 * Zdroje: obsah/prezentace (ceník, ke stažení, přechod) a docs/pravni-dokumenty.md (A, B).
 * Chromium z Playwrightu tiskne označené PDF (tagged) s jazykem cs, názvem dokumentu a osnovou.
 *
 * Spuštění: node scripts/pdf.mjs   Výstup: public/ke-stazeni/*.pdf, src/data/ke-stazeni.json a src/data/prirucky.json
 */
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'
import { marked } from 'marked'

const APP = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ROOT = APP
const VYSTUP = join(APP, 'public', 'ke-stazeni')
mkdirSync(VYSTUP, { recursive: true })
mkdirSync(join(APP, 'src', 'data'), { recursive: true })

const cti = (p) => readFileSync(join(ROOT, p), 'utf8').replace(/^---[\s\S]*?---\s*/, '').replace(/\{\/\*[\s\S]*?\*\/\}\s*/g, '')

/** Text od nadpisu `nadpis` (včetně) po další nadpis stejné nebo vyšší úrovně. */
function cast(md, nadpis) {
  const radky = md.split('\n')
  const i = radky.findIndex((r) => r.trim() === nadpis)
  if (i < 0) throw new Error(`Chybí oddíl ${nadpis}`)
  const uroven = /^#+/.exec(nadpis)[0].length
  let j = i + 1
  while (j < radky.length && !(new RegExp(`^#{1,${uroven}} `).test(radky[j]))) j++
  return radky.slice(i, j).join('\n')
}

const povys = (md, o) => md.replace(/^(#+) /gm, (_, h) => `${'#'.repeat(Math.max(1, h.length - o))} `)

const cenik = cti('obsah/prezentace/cenik.md')
const stazeni = cti('obsah/prezentace/ke-stazeni.md')
const prechod = cti('obsah/prezentace/prechod.md')
const pravo = readFileSync(join(ROOT, 'docs', 'pravni-dokumenty.md'), 'utf8')

const DOKUMENTY = [
  {
    soubor: 'vzorova-nabidka.pdf',
    nazev: 'Vzorová cenová nabídka',
    md: [
      '# Vzorová cenová nabídka',
      'Pro obec [DOPLNIT: název obce], [DOPLNIT: počet obyvatel] obyvatel. Nabídku připravila CodeKom s.r.o., IČO [DOPLNIT: IČO], dne [DOPLNIT: datum].',
      'Všechny ceny jsou orientační ceny „od“ bez DPH, měsíčně, nebo jednorázově, kde je to uvedeno. Orientační cena, přesnou pošleme v nabídce. Platí ke 4. 11. 2026.',
      povys(cast(cenik, '## Web obce podle úrovně editoru'), 0),
      povys(cast(cenik, '## Moduly navíc'), 0),
      povys(cast(cenik, '## Jednorázový poplatek za nasazení webu'), 0),
      povys(cast(cenik, '## AI hlasový bot na telefonní lince'), 0),
      povys(cast(cenik, '## Hodinová sazba experta a doplňkové služby'), 0),
      povys(cast(cenik, '## Katalog součástí pro chytrou obec'), 0).replace(/\[Katalog zařízení\]\(\/katalog\)/, 'Katalog zařízení na webu CodeKom'),
      povys(cast(cenik, '## Jak se platí'), 0),
      povys(cast(cenik, '## Podmínky ze smlouvy'), 0).replace('Celou smlouvu najdete na stránce [Ke stažení](/ke-stazeni).', 'Celá smlouva je přiložená.'),
      povys(cast(cenik, '## Co v ceně není'), 0),
    ].join('\n\n'),
  },
  { soubor: 'smlouva-o-poskytovani-sluzby.pdf', nazev: 'Smlouva o poskytování služby CodeKom', md: povys(cast(pravo, '## A) Smlouva o poskytování služby CodeKom'), 1) },
  { soubor: 'smlouva-o-zpracovani-osobnich-udaju.pdf', nazev: 'Smlouva o zpracování osobních údajů', md: povys(cast(pravo, '## B) Smlouva o zpracování osobních údajů'), 1) },
  { soubor: 'vzor-usneseni.pdf', nazev: 'Vzor usnesení rady obce', md: povys(cast(stazeni, '## Vzor usnesení'), 1) },
  { soubor: 'kontrolni-seznam-prechodu.pdf', nazev: 'Kontrolní seznam přechodu na CodeKom', md: [povys(cast(prechod, '## Kontrolní seznam přechodu'), 1), povys(cast(prechod, '## Co obec dodá'), 0)].join('\n\n') },
]

/** Příručky: stejný text jako na webu, obrazovky z public/produkt. */
const PRIRUCKY = ['starosta', 'redaktor', 'tahak'].map((klic) => {
  const md = cti(`obsah/prezentace/prirucka-${klic}.md`)
  return { klic, soubor: `prirucka-${klic}.pdf`, nazev: /^# (.+)$/m.exec(md)[1], md: md.replace(/^# .+$/m, '').trim() }
})

const ADRESA = (process.env.NEXT_PUBLIC_SITE_URL || 'https://codekomweb.vercel.app').replace(/\/$/, '')
const overpass = (sada) => readFileSync(join(APP, 'node_modules', '@fontsource-variable', 'overpass', 'files', `overpass-${sada}-wght-normal.woff2`)).toString('base64')
const ROZSAHY = { latin: 'U+0000-00FF,U+2013-2014,U+2018-201E,U+2022,U+2026,U+20AC', 'latin-ext': 'U+0100-02FF,U+1E00-1EFF' }
const pismo = ['latin', 'latin-ext'].map((s) => `@font-face{font-family:Overpass;font-weight:100 900;src:url('data:font/woff2;base64,${overpass(s)}') format('woff2');unicode-range:${ROZSAHY[s]}}`).join('')

/** Stejný vzhled jako web: Overpass, modrá smaltovaná cedule, čísla kroků jako čísla popisná. */
const CSS = `${pismo}
body{font-family:Overpass,sans-serif;font-size:11pt;line-height:1.5;color:#22262d;margin:0}
h1,h2,h3{font-weight:800;line-height:1.15;color:#15181d;letter-spacing:-0.01em;break-after:avoid}
h1{font-size:22pt;margin:0 0 12pt}h2{font-size:15pt;margin:20pt 0 6pt}h3{font-size:12pt;margin:13pt 0 4pt}
p{margin:0 0 8pt}li{margin-bottom:3pt}
table{border-collapse:collapse;width:100%;margin:8pt 0;font-size:10pt}th,td{border-bottom:0.5pt solid #b9c1cb;padding:5pt 8pt 3pt 0;text-align:left;vertical-align:top}thead th{border-bottom:1.2pt solid #0b3478;font-weight:700}tr{break-inside:avoid}
a{color:#0b3478}
.vzor{border:1.2pt solid #15181d;border-radius:3pt;padding:7pt 10pt 5pt;margin:0 0 16pt;font-weight:700}
.cedule{display:inline-block;position:relative;margin:0 0 14pt;padding:17pt 26pt 12pt;border-radius:8pt;background:#0f479f;color:#fff;font-size:25pt;box-shadow:inset 0 0 0 4pt #0f479f,inset 0 0 0 6pt #fff}
.prirucka p{orphans:3;widows:3}.uvod{font-size:12.5pt;margin-bottom:14pt}
.obsah{columns:2;column-gap:24pt;margin:0 0 6pt;padding:12pt 0 8pt;border-top:1.2pt solid #0b3478;border-bottom:1.2pt solid #0b3478;list-style:none}.obsah li{margin-bottom:4pt;break-inside:avoid}.obsah a{color:#22262d}
.kapitola{border-top:0.5pt solid #b9c1cb;padding-top:4pt;margin-top:20pt}.kapitola h2{margin-top:12pt}
.plati{color:#525a66;font-size:10pt}
.hlava{break-inside:avoid;break-after:avoid}
.kapitola img{display:block;width:100%;max-height:78mm;object-fit:cover;object-position:top left;border:0.6pt solid #b9c1cb;border-radius:4pt;margin:8pt 0 12pt}
.prirucka ol{list-style:none;counter-reset:krok;padding:0;margin:8pt 0}.prirucka ol li{counter-increment:krok;position:relative;min-height:18pt;padding:1.5pt 0 0 31pt;margin-bottom:7pt;break-inside:avoid}
.prirucka ol li::before{content:counter(krok);position:absolute;left:0;top:0;width:21pt;height:17pt;padding-top:1.5pt;box-sizing:border-box;text-align:center;font-weight:800;font-size:10.5pt;line-height:1.4;color:#fff;background:#0f479f;border-radius:3pt;box-shadow:inset 0 0 0 1pt #0f479f,inset 0 0 0 1.8pt #fff}
.prirucka ul:not(.obsah){list-style:none;padding:0;margin:8pt 0}.prirucka ul:not(.obsah) li{position:relative;padding-left:21pt;margin-bottom:6pt;break-inside:avoid}
.prirucka ul:not(.obsah) li::before{content:'';position:absolute;left:0;top:2pt;width:9pt;height:9pt;border:1.1pt solid #0b3478;border-radius:1.5pt}
.prirucka blockquote{margin:10pt 0;padding:9pt 12pt 5pt;border-left:4pt solid #ffcf70;background:#f4f6f8;break-inside:avoid}.prirucka blockquote p{margin:0 0 4pt}
.tahak{font-size:13.5pt}.tahak .kapitoly{display:grid;grid-template-columns:1fr 1fr;gap:0 24pt}.tahak .kapitola{margin-top:8pt;break-inside:avoid}.tahak .kapitola h2{font-size:17pt;margin:10pt 0 6pt}.tahak .cedule{font-size:26pt;margin-bottom:12pt}
.tahak ul:not(.obsah) li{padding-left:0;padding-bottom:13pt;border-bottom:0.6pt solid #8792a1}.tahak ul:not(.obsah) li::before{display:none}`

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const odkazy = (md) => md.replace(/\]\(\/(?!produkt)([^)]*)\)/g, `](${ADRESA}/$1)`)

function htmlDokumentu(d) {
  return `<p class="vzor">Vzor, před podpisem ke kontrole. CodeKom s.r.o.</p>${marked.parse(odkazy(d.md))}`
}

/** Nadpis, platnost, obrazovka a první krok drží na jedné stránce. */
const sHlavou = (html) => html.replace(/^([\s\S]*?<img[^>]*><\/p>)/, '<div class="hlava">$1</div>')

function htmlPrirucky(d) {
  const [uvod, ...kusy] = d.md.split(/^## /m)
  const kapitoly = kusy.map((k) => ({ nadpis: k.slice(0, k.indexOf('\n')).trim(), telo: k.slice(k.indexOf('\n') + 1) }))
  const telo = (t) =>
    marked
      .parse(odkazy(t))
      .replace(/<p>Platí pro: /g, '<p class="plati">Platí pro: ')
      .replace(/src="\/produkt\/([\w-]+\.webp)"/g, (_, f) => `src="data:image/webp;base64,${readFileSync(join(APP, 'public', 'produkt', f)).toString('base64')}"`)
  const obsah = d.klic === 'tahak' ? '' : `<ul class="obsah">${kapitoly.map((k, i) => `<li><a href="#k${i}">${esc(k.nadpis)}</a></li>`).join('')}</ul>`
  const uvodHtml = d.klic === 'tahak' ? '' : `<div class="uvod">${marked.parse(odkazy(uvod))}</div>`
  return `<div class="prirucka ${d.klic}"><h1 class="cedule">${esc(d.nazev)}</h1>${uvodHtml}${obsah}<div class="kapitoly">${kapitoly.map((k, i) => `<section class="kapitola">${sHlavou(`<h2 id="k${i}">${esc(k.nadpis)}</h2>${telo(k.telo)}`)}</section>`).join('')}</div></div>`
}

const prohlizec = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {})
async function vytiskni(d, html) {
  const stranka = await prohlizec.newPage()
  await stranka.setContent(`<!doctype html><html lang="cs"><head><meta charset="utf-8"><title>${esc(d.nazev)}</title><style>${CSS}</style></head><body>${html}</body></html>`, { waitUntil: 'load' })
  await stranka.evaluate(() => document.fonts.ready)
  const cil = join(VYSTUP, d.soubor)
  const pdf = await stranka.pdf({ path: cil, format: 'A4', tagged: true, outline: true, printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: `<div style="font-size:8pt;width:100%;text-align:center;font-family:sans-serif;color:#525a66">CodeKom, ${esc(d.nazev)}, strana <span class="pageNumber"></span> z <span class="totalPages"></span></div>`, margin: { top: '18mm', bottom: '20mm', left: '20mm', right: '20mm' } })
  await stranka.close()
  const stran = (pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) ?? []).length
  return { stran, velikostKb: Math.max(1, Math.round(statSync(cil).size / 1024)) }
}

let dokumenty, prirucky
try {
  ;[dokumenty, prirucky] = await Promise.all([
    Promise.all(DOKUMENTY.map(async (d) => ({ soubor: d.soubor, nazev: d.nazev, velikostKb: (await vytiskni(d, htmlDokumentu(d))).velikostKb }))),
    Promise.all(PRIRUCKY.map(async (d) => ({ klic: d.klic, soubor: d.soubor, ...(await vytiskni(d, htmlPrirucky(d))) }))),
  ])
} finally {
  await prohlizec.close()
}
const uloz = (soubor, data) => writeFileSync(join(APP, 'src', 'data', soubor), `${JSON.stringify(data, null, 2)}\n`)
uloz('ke-stazeni.json', dokumenty)
uloz('prirucky.json', prirucky)
console.log([...dokumenty, ...prirucky].map((s) => `${s.soubor} ${s.velikostKb} kB${s.stran ? `, ${s.stran} stran` : ''}`).join('\n'))
