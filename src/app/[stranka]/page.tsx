import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/komponenty/JsonLd'
import { udajFirmy } from '@/lib/firma'
import { KontaktniUdaje } from '@/komponenty/KontaktniUdaje'
import { KopirovatText } from '@/komponenty/KopirovatText'
import { Markdown } from '@/komponenty/Markdown'
import { PortalObceDashboard } from '@/komponenty/PortalObceDashboard'
import { Sekce } from '@/komponenty/Sekce'
import { SnimkyModulu } from '@/komponenty/SnimkyModulu'
import { StrankaHero, type TlacitkoHero } from '@/komponenty/StrankaHero'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import soubory from '@/data/ke-stazeni.json'
import { casti, naHtml, nactiStranku, vsechnyStranky } from '@/lib/obsah'
import { faqJsonLd } from '@/lib/seo'
import { velikostSouboru } from '@/lib/text'
import { jenZnacka, proNavstevnika, zobrazitZnacky } from '@/lib/znacky'

/** Stránky, které nemají vlastní rozvržení: text z obsah/prezentace beze změny. */
const VLASTNI = new Set(['/', '/ukazky', '/cenik', '/katalog', '/prirucky'])
const stranky = () => vsechnyStranky().filter((s) => !VLASTNI.has(s.adresa) && /^\/[\w-]+$/.test(s.adresa))

export const dynamicParams = false
export const generateStaticParams = () => stranky().map((s) => ({ stranka: s.adresa.slice(1) }))

export async function generateMetadata({ params }: { params: Promise<{ stranka: string }> }): Promise<Metadata> {
  const { stranka } = await params
  const s = stranky().find((x) => x.adresa === `/${stranka}`)
  return s ? { title: s.title, description: s.description, alternates: { canonical: s.adresa } } : {}
}

/**
 * Rozdělení úvodu na nadpis h1, perex a doplněk. Perex je jen první odstavec prostého textu,
 * seznamy, HTML a další odstavce jdou do doplňku, který se vykreslí jako markdown pod úvodním pásem.
 */
function rozeberUvod(uvodText: string) {
  const radky = uvodText.trim().split('\n')
  const nadpis = radky.find((r) => r.startsWith('# '))?.replace(/^#\s+/, '') ?? 'CodeKom'
  const bloky = radky
    .filter((r) => !r.startsWith('# '))
    .join('\n')
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
  const prvni = bloky[0] ?? ''
  const jeProstyText = prvni !== '' && !/^(- |\* |\d+\. |<|\||>)/.test(prvni)
  const zbytek = jeProstyText ? prvni : ''
  const doplnek = (jeProstyText ? bloky.slice(1) : bloky).join('\n\n')
  return { nadpis, zbytek, doplnek }
}

/** Doplněk úvodu (kontakty, seznamy, další odstavce) pod úvodním pásem. */
function DoplnekUvodu({ md }: { md: string }) {
  const html = naHtml(md)
  // Odstavec s nedoplněnými údaji návštěvník nevidí, prázdný pás by byl jen mezera.
  if (!html.replace(/<[^>]+>/g, '').trim()) return null
  return (
    <div className="obal pt-12">
      <div className="prosa">
        <Markdown html={html} />
      </div>
    </div>
  )
}

/** Perex v úvodním pásu: markdown odkazy [text](/adresa) jako odkazy, zbytek jako text. */
function perex(text: string): ReactNode[] {
  return (zobrazitZnacky() ? text : proNavstevnika(text)).split(/(\[[^\]]+\]\([^)]+\))/g).map((kus, i) => {
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(kus)
    return m ? (
      <Link key={i} href={m[2]!} className="font-semibold underline hover:no-underline">
        {m[1]}
      </Link>
    ) : (
      kus
    )
  })
}

/** Rozdělení těla sekce na uvod a podsekce podle ### */
function rozdelPodsekce(telo: string): { uvod: string; podsekce: { nadpis: string; telo: string }[] } {
  const kusy = telo.split(/^### /m)
  const uvod = (kusy.shift() ?? '').trim()
  return {
    uvod,
    podsekce: kusy.map((k) => {
      const i = k.indexOf('\n')
      return {
        nadpis: (i === -1 ? k : k.slice(0, i)).trim(),
        telo: (i === -1 ? '' : k.slice(i + 1)).trim(),
      }
    }),
  }
}

/** Tlačítka v titulku podstránky: nejvýš dvě, první vede k tomu, co tam obec hledá. */
const TLACITKA: Record<string, TlacitkoHero[]> = {
  'co-umime': [
    { href: '/cenik#kalkulacka', text: 'Spočítat cenu', primarni: true },
    { href: '/ukazky', text: 'Prohlédnout šablony' },
  ],
  'pro-koho': [
    { href: '/ukazky', text: 'Prohlédnout šablony', primarni: true },
    { href: '/cenik#kalkulacka', text: 'Spočítat cenu' },
  ],
  prechod: [
    { href: '/kontakt', text: 'Domluvit přechod', primarni: true },
    { href: '/prirucky/starosta', text: 'Příručka pro starostu' },
  ],
  dotace: [{ href: '/ke-stazeni', text: 'Podklady pro radu', primarni: true }],
  'bezpecnost-a-pravo': [{ href: '/ke-stazeni', text: 'Vzorové smlouvy ke stažení', primarni: true }],
}

/** Otázky (h3) s odpovědí do rozbalovacích <details>, nadpis zůstává v <summary> kvůli navigaci čtečkou. */
function naRozbalovaci(html: string): string {
  return html.replace(
    /<h3([^>]*)>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h[23][\s>]|$)/g,
    (_, atributy: string, otazka: string, odpoved: string) =>
      `<details class="otazka"><summary><h3${atributy}>${otazka}</h3></summary><div class="odpoved">${odpoved}</div></details>`,
  )
}

/** Čistý text vzoru usnesení pro schránku: bez úvodní poznámky a bez markdownu. */
function textUsneseni(telo: string): string {
  return telo
    .split('\n')
    .filter((r) => r.trim() && !r.startsWith('Vzor, před podpisem'))
    .map((r) => r.replace(/\*\*/g, ''))
    .join('\n')
    .trim()
}

/** Stránka ke stažení dokumentů */
function KeStazeni({ soubor }: { soubor: string }) {
  const s = nactiStranku(soubor)
  const { uvod, casti: c } = casti(s.telo)
  const { nadpis, zbytek, doplnek } = rozeberUvod(uvod)
  const dokumenty = c.find((x) => x.nadpis === 'Dokumenty')
  const popisy = (dokumenty?.telo ?? '').split('\n').filter((r) => r.startsWith('- '))
  const ostatni = c.filter((x) => x !== dokumenty)
  const faq = nactiStranku('faq').telo

  return (
    <div>
      <StrankaHero
        nadpis={nadpis}
        popis={perex(zbytek)}
        tlacitka={[
          { href: '/cenik#kalkulacka', text: 'Podklad s cenou pro naši obec', primarni: true },
          { href: '#caste-otazky', text: 'Časté otázky' },
        ]}
      />
      <DoplnekUvodu md={doplnek} />

      <section id="dokumenty" aria-labelledby="dokumenty-nadpis" className="pas pas-nebe scroll-mt-16">
        <div className="obal">
        <h2 id="dokumenty-nadpis">Dokumenty</h2>
        <ul className="listy">
          {soubory.map((f, i) => {
            const popis = (popisy[i] ?? '').replace(/^- \*\*[^*]+\*\*\s*/, '')
            return (
              <li key={f.soubor} className="listy-dokument">
                <div>
                  <h3 className="text-[25px] tracking-[-0.015em]">{f.nazev}</h3>
                  {popis ? <div className="prosa mt-3" dangerouslySetInnerHTML={{ __html: naHtml(popis) }} /> : null}
                </div>
                <a href={`/ke-stazeni/${f.soubor}`} className="tlacitko-obrys" download>
                  Stáhnout PDF, {velikostSouboru(f.velikostKb)}<span className="sr-only">: {f.nazev}</span>
                </a>
              </li>
            )
          })}
        </ul>
        </div>
      </section>

      <div className="kniha">
        <div className="obal">
        {ostatni.map((x) => (
          <Sekce key={x.nadpis} nadpis={x.nadpis}>
            <div className="prosa">
              <Markdown html={naHtml(x.telo, { nazev: x.nadpis })} />
            </div>
            {x.nadpis === 'Vzor usnesení' ? <KopirovatText text={textUsneseni(x.telo)} popisek="Zkopírovat text usnesení" /> : null}
          </Sekce>
        ))}
        </div>
      </div>

      <div className="pas-noc na-tmave">
        <h2 id="caste-otazky" className="obal scroll-mt-16 py-10 md:py-16">
          Časté otázky
        </h2>
      </div>
      <div className="kniha">
        <div className="obal">
        {casti(faq).casti.map((x) => (
          <Sekce key={x.nadpis} nadpis={x.nadpis}>
            <div className="prosa">
              <Markdown html={naRozbalovaci(naHtml(x.telo))} />
            </div>
          </Sekce>
        ))}
        </div>
      </div>
      <JsonLd data={faqJsonLd([s.telo, faq])} />

      <VyzvaSekce
        nadpis="Potřebujete nabídku s přesnou cenou?"
        perex="Napište velikost obce a moduly, o které máte zájem. Pošleme písemnou nabídku s přesnou cenou pro jednání rady."
      />
    </div>
  )
}

/** Část stránky Kontakt, kterou vykresluje KontaktniUdaje. */
const VZOR_ZPRAVY = 'Vzor zprávy'

/** Podstránka z textu: vjezd s cedulí a pod ním části s nadpisem v modrém okraji a textem vpravo. */
function ObecnaStranka({ s }: { s: { soubor: string; telo: string; title: string } }) {
  const { uvod, casti: c } = casti(s.telo)
  const { nadpis, zbytek, doplnek } = rozeberUvod(uvod)
  const sekce = c.filter((x) => x.nadpis !== VZOR_ZPRAVY).filter((x) => zobrazitZnacky() || !jenZnacka(x.telo))

  return (
    <div>
      <StrankaHero nadpis={nadpis} popis={s.soubor === 'kontakt' && !udajFirmy('telefon') && !udajFirmy('e-mail') ? 'Připravte si poptávku pro svou obec a podívejte se, co do ní napsat.' : perex(zbytek)} tlacitka={TLACITKA[s.soubor]} />

      {s.soubor === 'kontakt' ? <KontaktniUdaje vzorZpravy={c.find((x) => x.nadpis === VZOR_ZPRAVY)?.telo.trim() ?? ''} /> : <DoplnekUvodu md={doplnek} />}

      <div className="kniha">
        <div className="obal">
        {sekce.map((x) => {
          const { uvod: podUvod, podsekce } = rozdelPodsekce(x.telo)
          return (
            <Sekce key={x.nadpis} nadpis={x.nadpis}>
              {s.soubor === 'co-umime' ? <SnimkyModulu modul={x.nadpis} /> : null}
              {podUvod ? (
                <div className="prosa">
                  <Markdown html={naHtml(podUvod, { nazev: x.nadpis })} />
                </div>
              ) : null}
              {podsekce.length ? (
                <div className={`grid gap-x-12 gap-y-9 md:grid-cols-2 ${podUvod ? 'mt-7' : ''}`}>
                  {podsekce.map((sub) => (
                    <div key={sub.nadpis} className="min-w-0 md:has-[.tabulka]:col-span-2">
                      <h3 className="text-[23px]">{sub.nadpis}</h3>
                      <div className="prosa mt-2">
                        <Markdown html={naHtml(sub.telo, { nazev: sub.nadpis })} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
              {x.nadpis === 'Co připravujeme' ? (
                <div className="mt-12">
                  <h3 id="navrh-portalu" className="text-[24px]">Návrh portálu obce</h3>
                  <p className="mt-2 max-w-[42em]">Takhle by mohl vypadat portál, který občanovi ukáže služby obce na jednom místě. Údaje jsou ukázkové, nic se neodesílá.</p>
                  <PortalObceDashboard />
                </div>
              ) : null}
            </Sekce>
          )
        })}
        </div>
      </div>

      {s.soubor === 'kontakt' ? null : <VyzvaSekce />}
    </div>
  )
}

export default async function Stranka({ params }: { params: Promise<{ stranka: string }> }) {
  const { stranka } = await params
  const s = stranky().find((x) => x.adresa === `/${stranka}`)
  if (!s) notFound()

  return s.soubor === 'ke-stazeni' ? <KeStazeni soubor={s.soubor} /> : <ObecnaStranka s={s} />
}
