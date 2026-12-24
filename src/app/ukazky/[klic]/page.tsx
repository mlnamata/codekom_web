import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PrepinacPalet } from '@/komponenty/PrepinacPalet'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import { odkazAplikace, odkazDema } from '@/lib/demo'
import { najdiSablonu, sablonyGalerie } from '@/lib/sablony'
import { velkymPismenem } from '@/lib/text'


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
    <>
      <div className="obal pt-4">
        <nav aria-label="Drobečková navigace" className="text-[16px]">
          <ol className="flex gap-2">
            <li>
              <Link href="/ukazky" className="inline-flex min-h-11 items-center text-sediva underline">
                Šablony
              </Link>
            </li>
            <li aria-current="page" className="inline-flex min-h-11 items-center font-semibold">
              {s.nazev}
            </li>
          </ol>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4 pb-10 pt-4">
          <h1 className="text-[44px] leading-none tracking-[-0.03em] md:text-[88px]">Šablona {s.nazev}</h1>
          <p className="max-w-[24em] text-[20px] md:text-[23px]">{velkymPismenem(s.proKoho)}</p>
        </div>
      </div>

      <section aria-label="Ukázka šablony a barevné varianty">
        <PrepinacPalet nazev={s.nazev} palety={s.palety} odkazyDema={odkazy} aplikace={odkazAplikace()} mobil={s.snimekMobil} />
      </section>

      <div className="obal grid items-start gap-12 py-16 md:grid-cols-2 md:gap-20 md:py-24">
        <section aria-labelledby="cim-se-lisi">
          <h2 id="cim-se-lisi" className="md:!text-[40px]">Čím se šablona liší</h2>
          <p className="mt-4 text-[21px]">{velkymPismenem(s.cimSeLisi)}</p>
          <p className="mt-4">Všechny šablony mají úřední desku, rychlé úkony, kontakt na úřad a povinnou patičku a na telefonu sbalené menu.</p>
        </section>
        <section aria-labelledby="foto-uvod">
          <h2 id="foto-uvod" className="md:!text-[40px]">Co do ní dodáte</h2>
          <p className="mt-4 text-[21px]">Znak obce, kontakty a vlastní fotku do úvodu. Fotka v ukázce je jen ilustrační, vytvořila ji umělá inteligence.</p>
          <p className="mt-8">
            <Link href="/cenik#kalkulacka" className="tlacitko">
              Spočítat cenu pro naši obec
            </Link>
          </p>
        </section>
      </div>

      {/* Navigace na předchozí a další šablonu */}
      <nav aria-label="Další šablony" className="bg-plocha text-[21px] font-bold">
        <div className="obal flex flex-wrap justify-between gap-x-10 py-5">
        <Link href={`/ukazky/${predchozi.klic}`} className="odkaz text-akcent-tmavy">
          Předchozí: {predchozi.nazev}
        </Link>
        <Link href={`/ukazky/${dalsi.klic}`} className="odkaz text-akcent-tmavy">
          Další: {dalsi.nazev}
        </Link>
        </div>
      </nav>

      <VyzvaSekce
        nadpis={`Zaujala vás šablona ${s.nazev}?`}
        perex="Napište jméno obce. Připravíme nabídku s touto šablonou, vaším znakem a kontakty."
      />
    </>
  )
}
