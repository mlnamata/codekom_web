import type { Metadata } from 'next'
import { GalerieSablon } from '@/komponenty/GalerieSablon'
import { Markdown } from '@/komponenty/Markdown'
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

  return (
    <div className="obal">
      <StrankaHero nadpis="Šablony webů pro obce" popis="Všech 23 šablon na smyšlené obci Javoří Lhota se 684 obyvateli. Obsah je ve všech stejný, liší se rozvržení, písmo a barvy. Každá má 3 barevné varianty." />

      <section id="galerie" aria-label="Všechny šablony" className="mt-12 scroll-mt-24">
        <GalerieSablon
          sablony={sablonyGalerie().map((s) => ({ klic: s.klic, nazev: s.nazev, proKoho: s.proKoho, snimek: s.palety[0]!.snimek, paleta: s.palety[0]!.nazev, barvy: s.palety.map((p) => p.barvy[3]!.hodnota) }))}
        />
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
