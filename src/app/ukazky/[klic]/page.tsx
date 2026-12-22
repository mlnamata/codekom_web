import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FotoAi } from '@/komponenty/FotoAi'
import { PrepinacPalet } from '@/komponenty/PrepinacPalet'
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
    <div className="obal">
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

      <h1 className="mt-2 text-[38px] md:text-[56px]">Šablona {s.nazev}</h1>
      <p className="mt-2 text-[20px]">{velkymPismenem(s.proKoho)}</p>

      <section aria-label="Ukázka šablony a barevné varianty">
        <PrepinacPalet nazev={s.nazev} palety={s.palety} odkazyDema={odkazy} aplikace={odkazAplikace()} />
      </section>

      <div className="mt-16 grid items-start gap-10 md:grid-cols-[1fr_300px] md:gap-16">
        <div>
          <section aria-labelledby="cim-se-lisi">
            <h2 id="cim-se-lisi">Čím se šablona liší</h2>
            <p className="mt-3 text-[20px]">{velkymPismenem(s.cimSeLisi)}</p>
            <p className="mt-4 max-w-[60ch]">Všechny šablony mají úřední desku, rychlé úkony, kontakt na úřad a povinnou patičku a na telefonu sbalené menu.</p>
          </section>
          <section aria-labelledby="foto-uvod" className="mt-12">
            <h2 id="foto-uvod">Fotografie v úvodu</h2>
            <p className="mt-3 max-w-[60ch]">Obec sem vloží vlastní fotku. V ukázce je ilustrační fotografie vytvořená umělou inteligencí.</p>
            <div className="mt-5">
              <FotoAi src={s.foto} alt={`Fotografie z úvodu šablony ${s.nazev}.`} />
            </div>
          </section>
          <p className="mt-10">
            <Link href="/cenik#kalkulacka" className="tlacitko">
              Spočítat cenu pro naši obec
            </Link>
          </p>
        </div>
        <figure className="mx-auto w-[280px] md:w-full">
          <div className="overflow-hidden rounded-[34px] border-[9px] border-[#23272e] bg-white">
            <img src={s.snimekMobil} alt={`Úvodní stránka šablony ${s.nazev} na telefonu, paleta ${s.palety[0]!.nazev}.`} width={375} height={800} loading="lazy" className="h-auto w-full" />
          </div>
          <figcaption className="mt-3 text-[16px] text-sediva">Na telefonu se menu sbalí a obsah jde pod sebou ve stejném pořadí.</figcaption>
        </figure>
      </div>

      {/* Navigace na předchozí a další šablonu */}
      <nav aria-label="Další šablony" className="mt-16 flex flex-wrap justify-between gap-4 border-t border-linka pt-4 text-[20px] font-bold">
        <Link href={`/ukazky/${predchozi.klic}`} className="odkaz text-akcent-tmavy">
          Předchozí: {predchozi.nazev}
        </Link>
        <Link href={`/ukazky/${dalsi.klic}`} className="odkaz text-akcent-tmavy">
          Další: {dalsi.nazev}
        </Link>
      </nav>

      <VyzvaSekce
        nadpis={`Zaujala vás šablona ${s.nazev}?`}
        perex="Napište jméno obce. Připravíme nabídku s touto šablonou, vaším znakem a kontakty."
      />
    </div>
  )
}
