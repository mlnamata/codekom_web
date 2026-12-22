import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/komponenty/JsonLd'
import { KopirovatText } from '@/komponenty/KopirovatText'
import { Markdown } from '@/komponenty/Markdown'
import { PortalObceDashboard } from '@/komponenty/PortalObceDashboard'
import { StrankaHero } from '@/komponenty/StrankaHero'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import soubory from '@/data/ke-stazeni.json'
import { casti, naHtml, nactiStranku, vsechnyStranky } from '@/lib/obsah'
import { faqJsonLd } from '@/lib/seo'

/** Stránky, které nemají vlastní rozvržení: text z obsah/prezentace beze změny. */
const VLASTNI = new Set(['/', '/ukazky', '/cenik', '/katalog'])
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
  if (!md) return null
  return (
    <section className="prosa mt-10">
      <Markdown html={naHtml(md)} />
    </section>
  )
}

/** Perex v úvodním pásu: markdown odkazy [text](/adresa) jako odkazy, zbytek jako text. */
function perex(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((kus, i) => {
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

interface KonfiguracePodstranky {
  tlacitka: { href: string; text: string; primarni?: boolean }[]
  prosta?: boolean
}

const KONFIGURACE_STRANEK: Record<string, KonfiguracePodstranky> = {
  'co-umime': {
    tlacitka: [
      { href: '/ukazky', text: 'Prohlédnout 23 šablon', primarni: true },
      { href: '/cenik', text: 'Ceník modulů' },
    ],
  },
  'pro-koho': {
    tlacitka: [
      { href: '/ukazky', text: 'Prohlédnout šablony', primarni: true },
      { href: '/cenik', text: 'Kalkulačka cen' },
    ],
  },
  prechod: {
    tlacitka: [
      { href: '/kontakt', text: 'Nezávazně poptat přechod', primarni: true },
      { href: '/ke-stazeni', text: 'Podklady pro radu' },
    ],
  },
  kontakt: {
    tlacitka: [
      { href: '/ke-stazeni', text: 'Podklady pro jednání rady', primarni: true },
      { href: '/cenik', text: 'Kalkulačka cen' },
    ],
  },
  'o-nas': {
    tlacitka: [
      { href: '/kontakt', text: 'Spojit se s námi', primarni: true },
      { href: '/co-umime', text: 'Co vše umíme' },
    ],
  },
  dotace: {
    tlacitka: [
      { href: '/kontakt', text: 'Konzultovat financování', primarni: true },
      { href: '/ke-stazeni', text: 'Vzor usnesení' },
    ],
  },
  'bezpecnost-a-pravo': {
    tlacitka: [
      { href: '/ke-stazeni', text: 'Vzor smlouvy GDPR', primarni: true },
      { href: '/kontakt', text: 'Konzultace s námi' },
    ],
  },
  pristupnost: {
    tlacitka: [],
    prosta: true,
  },
  'zasady-osobnich-udaju': {
    tlacitka: [],
    prosta: true,
  },
  cookies: {
    tlacitka: [],
    prosta: true,
  },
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
  const faq = nactiStranku('faq').telo.replace(/^# /m, '## ')

  return (
    <div className="pb-16">
      <StrankaHero
        nadpis={nadpis}
        popis={perex(zbytek)}
        tlacitka={[
          { href: '#dokumenty', text: 'Přejít k dokumentům', primarni: true },
          { href: '#caste-otazky', text: 'Časté dotazy zastupitelů' },
        ]}
      />
      <DoplnekUvodu md={doplnek} />

      <section id="dokumenty" aria-labelledby="dokumenty-nadpis" className="mt-14 scroll-mt-28">
        <div className="max-w-[42em]">
          <h2 id="dokumenty-nadpis" className="mt-1 text-[26px] md:text-[34px] font-bold">
            Dokumenty ke stažení
          </h2>
          <p className="mt-2 text-[16px] text-sediva">
            Pro jednání rady nebo zastupitelstva.
          </p>
        </div>

        <ul className="radky mt-6">
          {soubory.map((f, i) => {
            const popis = (popisy[i] ?? '').replace(/^- \*\*[^*]+\*\*\s*/, '')
            return (
              <li key={f.soubor} className="gap-8 md:flex md:items-center md:justify-between">
                <div className="max-w-[42em]">
                  <h3 className="text-[19px]">{f.nazev}</h3>
                  {popis ? <div className="mt-1 text-[16px] text-sediva" dangerouslySetInnerHTML={{ __html: naHtml(popis).replace(/^<p>|<\/p>\s*$/g, '') }} /> : null}
                </div>
                <a href={`/ke-stazeni/${f.soubor}`} className="tlacitko-obrys mt-4 shrink-0 md:mt-0" download>
                  Stáhnout PDF, {f.velikostKb} kB<span className="sr-only">: {f.nazev}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </section>

      {ostatni.map((x) => (
        <section key={x.nadpis} className="mt-14">
          <div className="prosa">
            <Markdown html={naHtml(`## ${x.nadpis}\n${x.telo}`)} />
          </div>
          {x.nadpis === 'Vzor usnesení' ? <KopirovatText text={textUsneseni(x.telo)} popisek="Zkopírovat text usnesení" /> : null}
        </section>
      ))}

      <section aria-label="Časté otázky" className="mt-14">
        <div className="prosa">
          <Markdown html={naRozbalovaci(naHtml(faq))} />
        </div>
      </section>
      <JsonLd data={faqJsonLd([s.telo, faq])} />

      <VyzvaSekce
        nadpis="Potřebujete nabídku pro radu?"
        perex="Napište jméno obce a počet obyvatel. Pošleme nabídku s přesnou cenou."
      />
    </div>
  )
}

/** Vizuální rozvržení pro obecnou podstránku ve stylu landing page */
function ObecnaStranka({ s }: { s: { soubor: string; telo: string; title: string } }) {
  const { uvod, casti: c } = casti(s.telo)
  const { nadpis, zbytek, doplnek } = rozeberUvod(uvod)
  const cfg = KONFIGURACE_STRANEK[s.soubor]

  return (
    <div className="pb-16">
      <StrankaHero
        nadpis={nadpis}
        popis={perex(zbytek)}
        tlacitka={cfg?.tlacitka}
        prosta={cfg ? cfg.prosta : true}
      />

      <DoplnekUvodu md={doplnek} />

      {s.soubor === 'co-umime' ? (
        <section aria-labelledby="navrh-portalu" className="mt-14">
          <div className="mb-6 max-w-[44em]">
            <h2 id="navrh-portalu" className="mt-1 text-[26px] md:text-[34px] font-bold">
              Návrh portálu obce
            </h2>
            <p className="mt-2 text-[16px] text-sediva">
              Takhle může vypadat úřední deska, platby, hlášení závad, čidla a půjčovna na jedné obrazovce. Je to návrh vzhledu smyšlené obce, dá se proklikat. Hotový web a aplikaci ukazuje ukázková obec Javoří Lhota.
            </p>
          </div>
          <PortalObceDashboard />
        </section>
      ) : null}

      <div className="mt-12 space-y-12">
        {c.map((sekce) => {
          const { uvod: podUvod, podsekce } = rozdelPodsekce(sekce.telo)
          const maBentoKarty = podsekce.length > 0

          if (maBentoKarty) {
            return (
              <section key={sekce.nadpis} className="pt-2">
                <div className="max-w-[44em]">
                  <h2 className="mt-1 text-[26px] md:text-[34px] font-bold">
                    {sekce.nadpis}
                  </h2>
                  {podUvod ? (
                    <div className="prosa mt-3 max-w-none text-[16px] text-sediva">
                      <Markdown html={naHtml(podUvod)} />
                    </div>
                  ) : null}
                </div>

                <div className="radky mt-8">
                  {podsekce.map((sub) => (
                    <div key={sub.nadpis} className="gap-10 md:grid md:grid-cols-[1fr_2fr]">
                      <h3 className="text-[20px]">{sub.nadpis}</h3>
                      <div className="prosa mt-2 md:mt-0">
                        <Markdown html={naHtml(sub.telo)} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )
          }

          return (
            <section key={sekce.nadpis}>
              <div className="prosa">
                <Markdown html={naHtml(`## ${sekce.nadpis}\n${sekce.telo}`)} />
              </div>
            </section>
          )
        })}
      </div>

      {s.soubor === 'kontakt' || !cfg || cfg.prosta ? null : <VyzvaSekce />}
    </div>
  )
}

export default async function Stranka({ params }: { params: Promise<{ stranka: string }> }) {
  const { stranka } = await params
  const s = stranky().find((x) => x.adresa === `/${stranka}`)
  if (!s) notFound()

  return (
    <div className="obal">
      {s.soubor === 'ke-stazeni' ? <KeStazeni soubor={s.soubor} /> : <ObecnaStranka s={s} />}
    </div>
  )
}
