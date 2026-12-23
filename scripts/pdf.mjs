#!/usr/bin/env node
/**
 * PDF ke stažení: vzorová nabídka, smlouva A, smlouva B, vzor usnesení, kontrolní seznam přechodu a příručky.
 * Zdroje: obsah/prezentace (ceník, ke stažení, přechod) a docs/pravni-dokumenty.md (A, B).
 * Chromium z Playwrightu tiskne označené PDF (tagged) s jazykem cs, názvem dokumentu a osnovou.
 *
 * Spuštění: node scripts/pdf.mjs   Výstup: public/ke-stazeni/*.pdf, src/data/ke-stazeni.json a src/data/prirucky.json
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { marked } from 'marked'
import { APP, cti, htmlPrirucky, nactiKapitoly, odkazy, sProhlizecem } from './tisk.mjs'

const VYSTUP = join(APP, 'public', 'ke-stazeni')
mkdirSync(VYSTUP, { recursive: true })
mkdirSync(join(APP, 'src', 'data'), { recursive: true })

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
const pravo = readFileSync(join(APP, 'docs', 'pravni-dokumenty.md'), 'utf8')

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
const PRIRUCKY = ['starosta', 'redaktor', 'tahak'].map((klic) => ({ soubor: `prirucka-${klic}.pdf`, ...nactiKapitoly(`obsah/prezentace/prirucka-${klic}.md`, klic) }))

function htmlDokumentu(d) {
  return `<p class="vzor">Vzor, před podpisem ke kontrole. CodeKom s.r.o.</p>${marked.parse(odkazy(d.md))}`
}

const [dokumenty, prirucky] = await sProhlizecem((vytiskni) => {
  const tisk = (d, html) => vytiskni(join(VYSTUP, d.soubor), d.nazev, html)
  return Promise.all([
    Promise.all(DOKUMENTY.map(async (d) => ({ soubor: d.soubor, nazev: d.nazev, velikostKb: (await tisk(d, htmlDokumentu(d))).velikostKb }))),
    Promise.all(PRIRUCKY.map(async (d) => ({ klic: d.klic, soubor: d.soubor, ...(await tisk(d, htmlPrirucky(d))) }))),
  ])
})
const uloz = (soubor, data) => writeFileSync(join(APP, 'src', 'data', soubor), `${JSON.stringify(data, null, 2)}\n`)
uloz('ke-stazeni.json', dokumenty)
uloz('prirucky.json', prirucky)
console.log([...dokumenty, ...prirucky].map((s) => `${s.soubor} ${s.velikostKb} kB${s.stran ? `, ${s.stran} stran` : ''}`).join('\n'))
