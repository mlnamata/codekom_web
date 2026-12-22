import Link from 'next/link'
import type { ReactNode } from 'react'

export interface TlacitkoHero {
  href: string
  text: string
  primarni?: boolean
}

/** Titulek podstránky jako smaltovaná cedule. Nadpis, jedna až dvě věty a nejvýš dvě tlačítka. */
export function StrankaHero({ nadpis, popis, tlacitka = [] }: { nadpis: ReactNode; popis?: ReactNode; tlacitka?: TlacitkoHero[] }) {
  return (
    <section className="cedule na-tmave mt-6 px-8 py-10 md:mt-8 md:px-14 md:py-14">
      <h1 className="max-w-[20ch] text-[34px] md:text-[54px]">{nadpis}</h1>
      {popis ? <p className="mt-4 max-w-[60ch] text-[18px] md:text-[20px]">{popis}</p> : null}
      {tlacitka.length ? (
        <div className="mt-7 flex flex-wrap gap-3">
          {tlacitka.map((t) => (
            <Link key={t.href} href={t.href} className={`${t.primarni ? 'tlacitko' : 'tlacitko-obrys'} w-full sm:w-auto`}>
              {t.text}
            </Link>
          ))}
        </div>
      ) : null}
    </section>
  )
}
