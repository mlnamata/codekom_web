import Link from 'next/link'
import { KopirovatText } from '@/komponenty/KopirovatText'
import { odkazMailto, odkazTel, udajFirmy, type UdajFirmy } from '@/lib/firma'

const DALSI: [UdajFirmy, string][] = [
  ['úřední doba', 'Kdy nás zastihnete'],
  ['adresa', 'Adresa'],
  ['ID datové schránky', 'Datová schránka'],
]

/**
 * Kontakty z proměnných FIRMA_* jako tabulka u dveří úřadu, vedle ní vzor zprávy ke zkopírování.
 * Telefon a e-mail jsou na tabulce vždy, ostatní údaje jen vyplněné. „s.r.o.“ až s vyplněným IČO, tedy po zápisu firmy.
 */
export function KontaktniUdaje({ vzorZpravy }: { vzorZpravy: string }) {
  const telefon = udajFirmy('telefon')
  const email = udajFirmy('e-mail')
  return (
    <section aria-label="Kontaktní údaje" className="pas pas-nebe">
      <div className="obal grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <div>
        <div className="tabulka-dveri">
          <p className="tabulka-dveri-nazev">{udajFirmy('IČO') ? 'CodeKom s.r.o.' : 'CodeKom'}</p>
          <ul>
            <li>
              <span>Telefon</span>
              {telefon ? <a href={odkazTel(telefon)}>{telefon}</a> : <span className="text-sediva">doplníme</span>}
            </li>
            <li>
              <span>E-mail</span>
              {email ? <a href={odkazMailto(email, undefined, vzorZpravy)}>{email}</a> : <span className="text-sediva">doplníme</span>}
            </li>
            {DALSI.map(([klic, nazev]) => {
              const hodnota = udajFirmy(klic)
              return hodnota ? (
                <li key={klic}>
                  <span>{nazev}</span>
                  <span>{hodnota}</span>
                </li>
              ) : null
            })}
          </ul>
        </div>
        <h2 className="mt-12 !text-[24px]">Chcete rovnou i cenu?</h2>
        <p className="mt-2">V kalkulačce vyberete velikost obce a moduly. Text poptávky i s cenou z ní zkopírujete do e-mailu nebo datové zprávy.</p>
        <p className="mt-5">
          <Link href="/cenik#kalkulacka" className="tlacitko-obrys">
            Sestavit poptávku s cenou
          </Link>
        </p>
      </div>
      <div className="dopis">
        <h2 className="!text-[24px]">Vzor zprávy</h2>
        <p className="mt-1 text-[16px] text-sediva">Zkopírujte ho a doplňte místa v závorkách.</p>
        <div className="dopis-text">{vzorZpravy}</div>
        <KopirovatText text={vzorZpravy} popisek="Zkopírovat zprávu" />
      </div>
      </div>
    </section>
  )
}
