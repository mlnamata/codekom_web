import Link from 'next/link'
import type { ReactNode } from 'react'

export interface TlacitkoHero {
  href: string
  text: string
  primarni?: boolean
}

/** Titulek podstránky: smaltovaná cedule jen s názvem, pod ní jedna až dvě věty a nejvýš dvě tlačítka. */
export function StrankaHero({ nadpis, popis, tlacitka = [] }: { nadpis: ReactNode; popis?: ReactNode; tlacitka?: TlacitkoHero[] }) {
  return (
    <section className="mt-8 md:mt-12">
      <h1 className="cedule text-[31px] md:text-[52px]">{nadpis}</h1>
      {popis ? <p className="mt-6 max-w-[56ch] text-[19px] leading-normal md:mt-8 md:text-[22px]">{popis}</p> : null}
      {tlacitka.length ? (
        <div className="mt-6 flex flex-wrap gap-3">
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
