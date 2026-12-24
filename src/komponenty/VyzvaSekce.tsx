import Link from 'next/link'
import { odkazMailto, odkazTel, udajFirmy } from '@/lib/firma'

export interface TlacitkoVyzvy {
  href: string
  text: string
  primarni?: boolean
}

/** Závěr stránky ve tvaru žluté směrovky přes celou šířku okna (patří mimo `.obal`): co má obec udělat teď. Vyplněný telefon a e-mail jsou vidět přímo tady. */
export function VyzvaSekce({
  nadpis = 'Napište nám',
  perex,
  tlacitka = [
    { href: '/cenik#kalkulacka', text: 'Sestavit poptávku', primarni: true },
    { href: '/kontakt', text: 'Kontakt' },
  ],
}: {
  nadpis?: string
  /** Platí, jen když je vyplněný telefon nebo e-mail. */
  perex?: string
  tlacitka?: TlacitkoVyzvy[]
}) {
  const telefon = udajFirmy('telefon')
  const email = udajFirmy('e-mail')
  // Bez vyplněného kontaktu nesmí výzva slibovat, že nám někdo může napsat.
  const text =
    telefon || email
      ? (perex ?? 'Napište, jak se obec jmenuje a co se vám na dnešním webu nelíbí. Odpovíme a pošleme nabídku, kterou můžete předložit radě.')
      : 'Vyberte velikost obce a co potřebujete. Dostanete cenu, podklad pro radu na jednu stranu a text poptávky.'
  return (
    <section aria-labelledby="vyzva" className="smerovka-pas">
      <div className="smerovka">
      <div>
        <h2 id="vyzva">{nadpis}</h2>
        <p className="mt-4 max-w-[52ch] text-balance md:text-[20px]">{text}</p>
        {telefon || email ? (
          <p className="mt-4 flex flex-wrap gap-x-8 text-[20px] font-bold">
            {telefon ? (
              <a href={odkazTel(telefon)} className="inline-flex min-h-11 items-center text-noc">
                {telefon}
              </a>
            ) : null}
            {email ? (
              <a href={odkazMailto(email)} className="inline-flex min-h-11 items-center break-all text-noc">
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
      </div>
    </section>
  )
}
