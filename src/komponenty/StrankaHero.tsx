import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

export interface TlacitkoHero {
  href: string
  text: string
  primarni?: boolean
}

/** Delší název se na počítači zalomí u mezery nejblíž prostředku, cedule je pak jen tak široká, jak je dlouhý řádek. */
function naDvaRadky(nadpis: ReactNode): ReactNode {
  if (typeof nadpis !== 'string' || nadpis.length < 24) return nadpis
  const pul = nadpis.length / 2
  const mezery = [...nadpis].flatMap((z, i) => (z === ' ' ? [i] : []))
  const zlom = mezery.sort((a, b) => Math.abs(a - pul) - Math.abs(b - pul))[0]
  if (zlom === undefined) return nadpis
  return (
    <>
      {nadpis.slice(0, zlom + 1)}
      <br className="max-lg:hidden" />
      {nadpis.slice(zlom + 1)}
    </>
  )
}

/**
 * Vjezd na podstránku: smaltovaná cedule s názvem stojí na sloupcích v krajině z úvodu,
 * vedle ní je jedna až dvě věty a nejvýš dvě tlačítka. `children` nahradí tlačítka, když nestačí obyčejný odkaz.
 */
export function StrankaHero({ nadpis, popis, tlacitka = [], zpet, children }: { nadpis: ReactNode; popis?: ReactNode; tlacitka?: TlacitkoHero[]; zpet?: { href: string; text: string; zde: string }; children?: ReactNode }) {
  return (
    <>
      {zpet ? (
        <nav aria-label="Drobečková navigace" className="neTisknout obal text-[16px]">
          <ol className="flex gap-2">
            <li>
              <Link href={zpet.href} className="inline-flex min-h-12 items-center text-sediva underline">
                {zpet.text}
              </Link>
            </li>
            <li aria-current="page" className="inline-flex min-h-12 items-center font-semibold">
              {zpet.zde}
            </li>
          </ol>
        </nav>
      ) : null}
      <section className="vjezd na-tmave">
        <div className="vjezd-krajina" aria-hidden="true">
          <Image src="/fotky/uvod-cesta.webp" alt="" fill priority sizes="100vw" />
        </div>
        <div className="obal vjezd-mrizka">
          <div className="vjezd-cedule sloupky">
            <h1 className={`cedule text-[31px] ${typeof nadpis === 'string' && nadpis.length > 16 ? 'md:text-[clamp(32px,3.2vw,44px)]' : 'md:text-[clamp(40px,4.2vw,60px)]'}`}>{naDvaRadky(nadpis)}</h1>
          </div>
          {popis || tlacitka.length || children ? (
            <div className="vjezd-text">
              {popis ? <div className="text-[19px] leading-normal md:text-[21px]">{popis}</div> : null}
              {children ?? null}
              {!children && tlacitka.length ? (
                <div className="mt-6 flex flex-wrap gap-3">
                  {tlacitka.map((t) => (
                    <Link key={t.href} href={t.href} className={`${t.primarni ? 'tlacitko' : 'tlacitko-obrys'} w-full sm:w-auto`}>
                      {t.text}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>
    </>
  )
}
