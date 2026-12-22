import Link from 'next/link'
import { odkazMailto, odkazTel, udajFirmy } from '@/lib/firma'

export interface TlacitkoVyzvy {
  href: string
  text: string
  primarni?: boolean
}

/** Závěr stránky: co má obec udělat teď. Vyplněný telefon a e-mail jsou vidět přímo tady. */
export function VyzvaSekce({
  nadpis = 'Napište nám',
  perex = 'Napište, jak se obec jmenuje a co se vám na dnešním webu nelíbí. Odpovíme a pošleme nabídku, kterou můžete předložit radě.',
  tlacitka = [
    { href: '/cenik#kalkulacka', text: 'Sestavit poptávku', primarni: true },
    { href: '/kontakt', text: 'Kontakt' },
  ],
}: {
  nadpis?: string
  perex?: string
  tlacitka?: TlacitkoVyzvy[]
}) {
  const telefon = udajFirmy('telefon')
  const email = udajFirmy('e-mail')
  return (
    <section aria-labelledby="vyzva" className="mt-20 grid gap-8 rounded-3xl bg-plocha px-7 py-10 md:mt-24 md:grid-cols-[1fr_auto] md:items-end md:px-12 md:py-12">
      <div>
        <h2 id="vyzva">{nadpis}</h2>
        <p className="mt-3 max-w-[56ch]">{perex}</p>
        {telefon || email ? (
          <p className="mt-4 flex flex-wrap gap-x-8 text-[20px] font-bold">
            {telefon ? (
              <a href={odkazTel(telefon)} className="inline-flex min-h-11 items-center text-akcent-tmavy">
                {telefon}
              </a>
            ) : null}
            {email ? (
              <a href={odkazMailto(email)} className="inline-flex min-h-11 items-center break-all text-akcent-tmavy">
                {email}
              </a>
            ) : null}
          </p>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-3">
        {tlacitka.map((t) => (
          <Link key={t.href} href={t.href} className={t.primarni ? 'tlacitko' : 'tlacitko-obrys'}>
            {t.text}
          </Link>
        ))}
      </div>
    </section>
  )
}
