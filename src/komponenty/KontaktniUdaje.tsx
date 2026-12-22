import { odkazMailto, odkazTel, udajFirmy, type UdajFirmy } from '@/lib/firma'
import Link from 'next/link'

const DALSI: [UdajFirmy, string][] = [
  ['úřední doba', 'Kdy nás zastihnete'],
  ['adresa', 'Adresa'],
  ['ID datové schránky', 'Datová schránka'],
]

/** Kontakty z proměnných FIRMA_*. Telefon a e-mail jsou tu vždy, ostatní údaje jen vyplněné. */
export function KontaktniUdaje() {
  const telefon = udajFirmy('telefon')
  const email = udajFirmy('e-mail')
  const velky = 'inline-flex min-h-11 items-center break-all text-[24px] font-extrabold text-akcent-tmavy md:text-[30px]'
  return (
    <section aria-label="Kontaktní údaje" className="mt-12 grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
      <ul className="space-y-5">
        <li>
          <span className="block font-bold">Telefon</span>
          {telefon ? (
            <a href={odkazTel(telefon)} className={velky}>
              {telefon}
            </a>
          ) : (
            <span className="text-sediva">doplníme</span>
          )}
        </li>
        <li>
          <span className="block font-bold">E-mail</span>
          {email ? (
            <a href={odkazMailto(email)} className={velky}>
              {email}
            </a>
          ) : (
            <span className="text-sediva">doplníme</span>
          )}
        </li>
        {DALSI.map(([klic, nazev]) => {
          const hodnota = udajFirmy(klic)
          return hodnota ? (
            <li key={klic}>
              <span className="block font-bold">{nazev}</span>
              {hodnota}
            </li>
          ) : null
        })}
      </ul>
      <div className="karta p-6 md:p-7">
        <h2 className="!text-[24px]">Poptávka za dvě minuty</h2>
        <p className="mt-2">V kalkulačce vyberete velikost obce a moduly. Text poptávky z ní zkopírujete do e-mailu nebo datové zprávy.</p>
        <p className="mt-5">
          <Link href="/cenik#kalkulacka" className="tlacitko">
            Sestavit poptávku
          </Link>
        </p>
      </div>
    </section>
  )
}
