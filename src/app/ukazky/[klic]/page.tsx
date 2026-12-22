import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FotoAi } from '@/komponenty/FotoAi'
import { PrepinacPalet } from '@/komponenty/PrepinacPalet'
import { StrankaHero } from '@/komponenty/StrankaHero'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import { odkazAplikace, odkazDema } from '@/lib/demo'
import { najdiSablonu, sablonyGalerie } from '@/lib/sablony'

const velkymPismenem = (t: string) => t.charAt(0).toLocaleUpperCase('cs-CZ') + t.slice(1)

/** Popis pro vyhledávače do 160 znaků, zkrácený na celé slovo. */
function zkratPopis(t: string): string {
  if (t.length <= 160) return t
  const kus = t.slice(0, 157)
  return `${kus.slice(0, kus.lastIndexOf(' '))}…`
}

export const dynamicParams = false
export const generateStaticParams = () => sablonyGalerie().map((s) => ({ klic: s.klic }))

export async function generateMetadata({ params }: { params: Promise<{ klic: string }> }): Promise<Metadata> {
  const s = najdiSablonu((await params).klic)
  if (!s) return {}
  return {
    title: `Šablona ${s.nazev} pro web obce – CodeKom`,
    description: zkratPopis(`Šablona ${s.nazev} ${s.proKoho.replace(/\.$/, '')}. ${velkymPismenem(s.cimSeLisi)}`),
    alternates: { canonical: `/ukazky/${s.klic}` },
  }
}

/** Popisy šablon jsou v datech psané jako část věty. */
const velke = (t: string) => t.charAt(0).toLocaleUpperCase('cs-CZ') + t.slice(1)

export default async function DetailSablony({ params }: { params: Promise<{ klic: string }> }) {
  const { klic } = await params
  const vse = sablonyGalerie()
  const i = vse.findIndex((s) => s.klic === klic)
  const s = vse[i]
  if (!s) notFound()
  const dalsi = vse[(i + 1) % vse.length]!
  const predchozi = vse[(i - 1 + vse.length) % vse.length]!
  const odkazy = s.palety.map((p) => odkazDema(s.klic, p.index))

  return (
    <div className="obal pb-24">
      <nav aria-label="Drobečková navigace" className="pt-6 text-[14px] text-sediva">
        <Link href="/ukazky" className="inline-flex min-h-11 items-center underline hover:text-text hover:no-underline">
          Šablony
        </Link>
        <span className="mx-2 text-linka" aria-hidden="true">
          /
        </span>
        <span aria-current="page" className="font-medium text-text">
          {s.nazev}
        </span>
      </nav>

      <StrankaHero
        nadpis={`Šablona ${s.nazev}`}
        popis={velke(s.proKoho)}
        tlacitka={[
          { href: '/cenik', text: 'Spočítat cenu v kalkulačce', primarni: true },
          { href: '/kontakt', text: 'Poptat tuto šablonu' },
        ]}
      />

      {/* Interaktivní přepínač a velký náhled */}
      <section aria-label="Ukázka šablony a barevné palety">
        <PrepinacPalet
          nazev={s.nazev}
          palety={s.palety}
          odkazyDema={odkazy}
          aplikace={odkazAplikace()}
        />
      </section>

      {/* Podrobnosti: Čím se liší, mobilní náhled a fotografie */}
      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_280px]">
        <div>
          <section aria-labelledby="cim-se-lisi">
            <h2 id="cim-se-lisi" className="text-[28px]">
              Čím se šablona liší
            </h2>
            <p className="mt-3 max-w-[38em]">{velke(s.cimSeLisi)}</p>
            <p className="mt-3 max-w-[38em] text-sediva">
              Všechny šablony mají úřední desku, rychlé úkony, kontakt na úřad a povinnou patičku a na telefonu sbalené menu.
            </p>
          </section>
          <section aria-labelledby="foto-uvod" className="mt-10">
            <h2 id="foto-uvod" className="text-[28px]">
              Fotka v úvodu
            </h2>
            <p className="mb-5 mt-3 text-sediva">Obec sem vloží vlastní fotku. V ukázce je fotka vytvořená umělou inteligencí.</p>
            <FotoAi src={s.foto} alt={`Fotografie z úvodu šablony ${s.nazev}.`} />
          </section>
        </div>
        <section aria-labelledby="na-telefonu">
          <h2 id="na-telefonu" className="text-[22px]">
            Na telefonu
          </h2>
          <img
            src={s.snimekMobil}
            alt={`Úvodní stránka šablony ${s.nazev} na telefonu, paleta ${s.palety[0]!.nazev}.`}
            width={375}
            height={800}
            loading="lazy"
            className="mt-4 h-auto w-[280px] rounded-lg border border-linka"
          />
        </section>
      </div>

      <nav aria-label="Další šablony" className="mt-14 flex flex-wrap justify-between gap-4 border-t border-linka pt-5">
        <Link href={`/ukazky/${predchozi.klic}`} className="odkaz inline-flex min-h-11 items-center">
          Předchozí: {predchozi.nazev}
        </Link>
        <Link href={`/ukazky/${dalsi.klic}`} className="odkaz inline-flex min-h-11 items-center">
          Další: {dalsi.nazev}
        </Link>
      </nav>

      <VyzvaSekce
        nadpis={`Zaujala vás šablona ${s.nazev}?`}
        perex="Napište nám. Připravíme ji s vaším znakem a kontakty."
      />
    </div>
  )
}
