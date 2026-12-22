import Link from 'next/link'

export interface TlacitkoVyzvy {
  href: string
  text: string
  primarni?: boolean
}

/** Závěr stránky: co nám napsat a kam. */
export function VyzvaSekce({
  nadpis = 'Napište nám',
  perex = 'Napište, jak se obec jmenuje a co se vám na dnešním webu nelíbí. Odpovíme a pošleme nabídku, kterou můžete předložit radě.',
  tlacitka = [
    { href: '/kontakt', text: 'Kontakt a nabídka', primarni: true },
    { href: '/ke-stazeni', text: 'Podklady pro radu' },
  ],
}: {
  nadpis?: string
  perex?: string
  tlacitka?: TlacitkoVyzvy[]
}) {
  return (
    <section aria-labelledby="vyzva" className="mt-20 border-t-2 border-cerna pt-8 md:grid md:grid-cols-[1fr_auto] md:items-end md:gap-12">
      <div>
        <h2 id="vyzva" className="text-[28px] md:text-[36px]">
          {nadpis}
        </h2>
        <p className="mt-3 max-w-[36em] text-[17px] text-sediva">{perex}</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3 md:mt-0">
        {tlacitka.map((t) => (
          <Link key={t.href} href={t.href} className={t.primarni ? 'tlacitko' : 'tlacitko-obrys'}>
            {t.text}
          </Link>
        ))}
      </div>
    </section>
  )
}
