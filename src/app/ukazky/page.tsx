import type { Metadata } from 'next'
import Link from 'next/link'
import { Markdown } from '@/komponenty/Markdown'
import { Snimek } from '@/komponenty/Snimek'
import { StrankaHero } from '@/komponenty/StrankaHero'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import { casti, naHtml, nactiStranku } from '@/lib/obsah'
import { sablonyGalerie } from '@/lib/sablony'

const stranka = nactiStranku('ukazky')

export const metadata: Metadata = {
  title: stranka.title,
  description: stranka.description,
  alternates: { canonical: '/ukazky' },
}

export default function Ukazky() {
  const { casti: c } = casti(stranka.telo)
  const vyber = c.find((x) => x.nadpis === 'Jak šablonu vybrat')
  const sablony = sablonyGalerie()

  return (
    <div className="obal pb-24">
      <StrankaHero
        nadpis="Šablony webů pro vaši obec"
        popis="Všechny ukazují smyšlenou obec Javoří Lhota se 684 obyvateli. Obsah je stejný, liší se rozvržení, písmo a barvy. Úřední desku a hlášení do mobilu má každá."
        tlacitka={[
          { href: '#galerie', text: 'Prohlédnout všech 23 šablon', primarni: true },
          { href: '/cenik', text: 'Ceník a kalkulačka' },
        ]}
      />

      {/* Kompletní přehledová mřížka všech 23 šablon */}
      <section id="galerie" aria-labelledby="vsech-20" className="mt-14 scroll-mt-28">
        <div className="max-w-[42em]">
          <h2 id="vsech-20" className="mt-1 text-[26px] md:text-[34px]">
            Všech 23 šablon
          </h2>
          <p className="mt-2 text-[16px] text-sediva">
            U každé najdete tři barevné varianty, náhled na telefonu a popis, čím se liší.
          </p>
        </div>

        <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {sablony.map((s) => (
            <li key={s.klic}>
              <Link
                href={`/ukazky/${s.klic}`}
                className="group block no-underline"
              >
                <div>
                  <Snimek
                    src={s.palety[0]!.snimek}
                    alt={`Úvodní stránka šablony ${s.nazev} pro obec Javoří Lhota, paleta ${s.palety[0]!.nazev}.`}
                    sizes="(min-width: 1120px) 360px, (min-width: 640px) 50vw, 100vw"
                  />
                  <div className="pt-4">
                    <div className="flex items-center justify-between">
                      <span className="flex gap-1.5" aria-hidden="true">
                        {s.palety.map((p) => (
                          <span
                            key={p.index}
                            className="size-3.5 rounded-full border border-linka"
                            style={{ background: p.barvy[3]!.hodnota }}
                          />
                        ))}
                      </span>
                    </div>
                    <h3
                      className="mt-1 text-[22px] font-bold text-noc group-hover:text-akcent-tmavy"
                    >
                      {s.nazev}
                    </h3>
                    <p className="mt-1 text-[16px] text-sediva first-letter:uppercase">{s.proKoho}</p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Jak šablonu vybrat */}
      {vyber ? (
        <section aria-labelledby="jak-vybrat" className="mt-24">
          <div className="na-tmave obzor relative isolate overflow-hidden rounded-xl bg-noc px-6 py-14 md:px-14 md:py-16">
            <h2 id="jak-vybrat" className="mt-2 text-[28px] md:text-[36px]">
              Jak šablonu vybrat
            </h2>
            <div className="mt-8 max-w-[48em] text-white/85">
              <Markdown html={naHtml(vyber.telo)} />
            </div>
            <div className="mt-10 flex flex-wrap gap-4 border-t border-white/10 pt-6">
              <Link href="/urovne" className="tlacitko">
                Úrovně editoru
              </Link>
              <Link href="/kontakt" className="tlacitko-obrys">
                Poradit s výběrem
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <VyzvaSekce
        nadpis="Vybrali jste si šablonu?"
        perex="Napište nám, která šablona se vám líbí. Připravíme ukázku přímo s vaším znakem a obsahem."
      />
    </div>
  )
}
