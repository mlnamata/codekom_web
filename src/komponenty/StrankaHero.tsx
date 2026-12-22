import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

/**
 * Úvodní pás podstránky: nadpis, jedna věta a nejvýš dvě tlačítka na fotce cesty.
 * Právní a informační stránky (`prosta`) mají jen nadpis na bílé, čte se v nich text.
 */
export function StrankaHero({
  nadpis,
  popis,
  tlacitka = [],
  prosta = false,
}: {
  nadpis: ReactNode
  popis?: ReactNode
  tlacitka?: { href: string; text: string; primarni?: boolean }[]
  prosta?: boolean
}) {
  if (prosta) {
    return (
      <header className="pt-14 md:pt-20">
        <h1 className="max-w-[20ch] text-[36px] md:text-[48px]">{nadpis}</h1>
        {popis ? <p className="mt-5 max-w-[40em] text-[18px] text-sediva md:text-[20px]">{popis}</p> : null}
      </header>
    )
  }
  return (
    <section className="na-tmave relative left-[50%] right-[50%] isolate -ml-[50vw] -mr-[50vw] w-screen overflow-hidden bg-noc">
      <figure className="absolute inset-0 -z-10 m-0" aria-hidden="true">
        <Image src="/fotky/uvod-cesta.webp" alt="" fill sizes="100vw" className="object-cover object-[60%_72%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,33,27,0.95)_0%,rgba(13,33,27,0.82)_55%,rgba(13,33,27,0.45)_100%)]" />
      </figure>
      <div className="obal py-14 md:py-20">
        <h1 className="max-w-[20ch] text-[36px] md:text-[52px]">{nadpis}</h1>
        {popis ? <p className="mt-5 max-w-[38em] text-[18px] text-white/90 md:text-[20px]">{popis}</p> : null}
        {tlacitka.length > 0 ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {tlacitka.map((t) => (
              <Link key={t.href} href={t.href} className={`${t.primarni ? 'tlacitko' : 'tlacitko-obrys'} w-full sm:w-auto`}>
                {t.text}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
