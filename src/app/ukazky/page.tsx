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
    <div className="obal">
      <StrankaHero nadpis="Šablony webů pro obce" popis="Všech 23 šablon na smyšlené obci Javoří Lhota se 684 obyvateli. Obsah je ve všech stejný, liší se rozvržení, písmo a barvy. Každá má 3 barevné varianty." />

      <section id="galerie" aria-label="Všechny šablony" className="mt-12 scroll-mt-24">
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {sablony.map((s) => (
            <li key={s.klic}>
              <Link href={`/ukazky/${s.klic}`} className="group block no-underline">
                <Snimek
                  src={s.palety[0]!.snimek}
                  alt={`Úvodní stránka šablony ${s.nazev} pro obec Javoří Lhota, paleta ${s.palety[0]!.nazev}.`}
                  sizes="(min-width: 1080px) 500px, (min-width: 640px) 50vw, 100vw"
                />
                <span className="mt-3 flex items-center justify-between gap-4">
                  <span className="text-[24px] font-extrabold text-cerna group-hover:underline">{s.nazev}</span>
                  <span className="flex gap-1.5" aria-hidden="true">
                    {s.palety.map((p) => (
                      <span key={p.index} className="h-5 w-8 rounded-sm" style={{ background: p.barvy[3]!.hodnota }} />
                    ))}
                  </span>
                </span>
                <span className="mt-0.5 block text-sediva">{s.proKoho}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Jak šablonu vybrat */}
      {vyber ? (
        <section aria-labelledby="jak-vybrat" className="mt-20">
          <h2 id="jak-vybrat">Jak šablonu vybrat</h2>
          <div className="prosa mt-4">
            <Markdown html={naHtml(vyber.telo)} />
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
