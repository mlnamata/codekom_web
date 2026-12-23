import Link from 'next/link'
import { odkazMailto, odkazTel, udajFirmy } from '@/lib/firma'
import { Logo } from './Logo'

const SLOUPCE = [
  {
    nadpis: 'Produkt',
    odkazy: [
      ['/ukazky', 'Šablony webů'],
      ['/urovne', 'Úrovně editoru'],
      ['/cenik', 'Ceník'],
      ['/katalog', 'Katalog zařízení'],
      ['/co-umime', 'Co umíme'],
      ['/dotace', 'Dotace'],
    ],
  },
  {
    nadpis: 'Pro obce',
    odkazy: [
      ['/pro-koho', 'Pro koho'],
      ['/prechod', 'Přechod na CodeKom'],
      ['/prirucky', 'Příručky'],
      ['/ke-stazeni', 'Ke stažení'],
      ['/ke-stazeni#caste-otazky', 'Časté otázky'],
      ['/bezpecnost-a-pravo', 'Bezpečnost a právo'],
    ],
  },
  {
    nadpis: 'CodeKom',
    odkazy: [
      ['/o-nas', 'O nás'],
      ['/kontakt', 'Kontakt'],
      ['/pristupnost', 'Prohlášení o přístupnosti'],
      ['/obchodni-podminky', 'Obchodní podmínky'],
      ['/zasady-osobnich-udaju', 'Osobní údaje'],
      ['/cookies', 'Cookies'],
    ],
  },
]

export function Paticka() {
  const ico = udajFirmy('IČO')
  const telefon = udajFirmy('telefon')
  const email = udajFirmy('e-mail')
  return (
    <footer className="na-tmave mt-20 bg-noc text-white">
      <div className="obal grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo bile />
          <p className="mt-3 text-[17px] text-sediva-tma">Tvoříme kódy pro lidi.</p>
          {/* „s.r.o.“ se píše až s vyplněným IČO, tedy po zápisu firmy. */}
          {ico ? <p className="mt-4 text-[16px] text-sediva-tma">CodeKom s.r.o., IČO {ico}</p> : null}
          {telefon ? (
            <a href={odkazTel(telefon)} className="mt-2 flex min-h-11 items-center">
              {telefon}
            </a>
          ) : null}
          {email ? (
            <a href={odkazMailto(email)} className="flex min-h-11 items-center break-all">
              {email}
            </a>
          ) : null}
        </div>
        {SLOUPCE.map((s) => (
          <nav key={s.nadpis} aria-label={s.nadpis}>
            <h2 className="mb-2 !text-[18px]">
              {s.nadpis}
            </h2>
            <ul>
              {s.odkazy.map(([href, text]) => (
                <li key={href}>
                  <Link href={href!} className="inline-flex min-h-11 items-center text-white no-underline hover:underline">
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="obal pb-8 text-[15px] text-sediva-tma">
        <p className="border-t border-white/25 pt-6">Web nepoužívá cookies ani měření návštěvnosti. Fotografie s odznakem AI vytvořila umělá inteligence.</p>
      </div>
    </footer>
  )
}
