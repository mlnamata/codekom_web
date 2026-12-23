import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Markdown } from '@/komponenty/Markdown'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import { odkazAdministrace } from '@/lib/demo'
import { naHtml } from '@/lib/obsah'
import { PRIRUCKY, nactiPrirucku, pocetStran, type Kapitola, type KlicPrirucky } from '@/lib/prirucky'

export const dynamicParams = false
export const generateStaticParams = () => PRIRUCKY.map((klic) => ({ klic }))

const najdi = (klic: string) => (PRIRUCKY.includes(klic as KlicPrirucky) ? nactiPrirucku(klic as KlicPrirucky) : null)

export async function generateMetadata({ params }: { params: Promise<{ klic: string }> }): Promise<Metadata> {
  const p = najdi((await params).klic)
  return p ? { title: p.title, description: p.description, alternates: { canonical: `/prirucky/${p.klic}` } } : {}
}

function Obsah({ kapitoly }: { kapitoly: Kapitola[] }) {
  return (
    <ul>
      {kapitoly.map((k) => (
        <li key={k.kotva}>
          <a href={`#${k.kotva}`}>{k.nadpis}</a>
        </li>
      ))}
    </ul>
  )
}

export default async function StrankaPrirucky({ params }: { params: Promise<{ klic: string }> }) {
  const p = najdi((await params).klic)
  if (!p) notFound()
  const administrace = p.klic === 'redaktor' ? odkazAdministrace('zaklad') : null
  const jeTahak = p.klic === 'tahak'

  return (
    <div className="obal">
      <nav aria-label="Drobečková navigace" className="neTisknout mt-6 text-[15px]">
        <ol className="flex gap-2">
          <li>
            <Link href="/prirucky" className="inline-flex min-h-11 items-center text-sediva underline">
              Příručky
            </Link>
          </li>
          <li aria-current="page" className="inline-flex min-h-11 items-center font-semibold">
            {p.nadpis}
          </li>
        </ol>
      </nav>
      <h1 className="cedule mt-1 text-[31px] md:text-[52px]">{p.nadpis}</h1>
      <div className="mt-6 max-w-[56ch] text-[19px] leading-normal md:mt-8 md:text-[22px]">
        <Markdown html={naHtml(p.uvod)} />
      </div>
      <div className="neTisknout mt-6 flex flex-wrap gap-3">
        <a href={`/ke-stazeni/${p.pdf.soubor}`} className="tlacitko w-full sm:w-auto" download>
          Stáhnout PDF, {pocetStran(p.pdf.stran)}
        </a>
        {administrace ? (
          <a href={administrace} className="tlacitko-obrys w-full sm:w-auto" rel="noopener noreferrer">
            Vyzkoušet v ukázce
          </a>
        ) : null}
      </div>

      <div className={jeTahak ? 'mt-14' : 'prirucka-stranka mt-14'}>
        {jeTahak ? null : (
          <nav aria-label="Obsah příručky" className="prirucka-obsah neTisknout">
            <details className="lg:hidden">
              <summary>Obsah příručky</summary>
              <Obsah kapitoly={p.kapitoly} />
            </details>
            <div className="max-lg:hidden">
              <p>Obsah</p>
              <Obsah kapitoly={p.kapitoly} />
            </div>
          </nav>
        )}
        <div className={jeTahak ? 'prirucka tahak' : 'prirucka'}>
          {p.kapitoly.map((k) => (
            <section key={k.kotva} aria-labelledby={k.kotva}>
              <h2 id={k.kotva}>{k.nadpis}</h2>
              {k.plati ? <p className="prirucka-plati">Platí pro: {k.plati}</p> : null}
              {k.obrazek ? <Image src={k.obrazek.src} alt={k.obrazek.alt} width={1200} height={k.obrazek.src.includes('prehled') ? 806 : 918} sizes="(min-width: 1080px) 740px, 100vw" /> : null}
              <Markdown html={naHtml(k.telo)} />
            </section>
          ))}
        </div>
      </div>

      <VyzvaSekce />
    </div>
  )
}
