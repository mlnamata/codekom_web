import type { Metadata } from 'next'
import Link from 'next/link'
import { StrankaHero } from '@/komponenty/StrankaHero'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import { STITEK_CENY, kc } from '@/lib/cenik'
import { BLOKY, MATICE, ROLE, UROVNE, type Hodnota } from '@/lib/urovne'

export const metadata: Metadata = {
  title: 'Tři úrovně editoru webu obce – CodeKom',
  description:
    'Základ: píšu obsah. Pokročilý: skládám stránky. Advance: upravuji skoro vše. Porovnání funkcí, rolí a cen všech tří úrovní editoru.',
  alternates: { canonical: '/urovne' },
}

const OBLASTI = [...new Set(MATICE.map((r) => r.oblast))]

function Bunka({ h }: { h: Hodnota }) {
  if (h === true)
    return <span className="font-bold text-akcent-tmavy">Ano</span>
  if (h === false) return <span className="text-sediva">Ne</span>
  return <span className="font-medium text-text">{h}</span>
}

export default function Urovne() {
  return (
    <div className="obal">
      <StrankaHero nadpis="Co chcete na webu sami ovládat" popis="Úroveň určuje, co obec smí na webu změnit. Ani v nejvyšší úrovni nejde rozbít přístupnost ani povinné části webu, editor takovou změnu nepustí do publikace. Na vyšší úroveň přejdete kdykoli a obsah zůstane." />

      <section aria-labelledby="tri-urovne" className="mt-12">
        <h2 id="tri-urovne" className="sr-only">
          Přehled tří úrovní editoru
        </h2>
        <ul className="grid gap-5 md:grid-cols-3">
          {UROVNE.map((u) => (
            <li key={u.klic} className="karta flex flex-col p-6">
              <h3 className="text-[28px]">{u.nazev}</h3>
              <p className="mt-1 font-bold">{u.proKoho}</p>
              <p className="mt-3 flex-1">{u.popis}</p>
              <p className="mt-5">
                <span className="text-[30px] font-extrabold text-noc">od {kc(u.ceny[0])}</span>
                <span className="block text-[16px] text-sediva">měsíčně bez DPH, obec do 500 obyvatel</span>
              </p>
              <Link href={`/urovne/${u.klic}`} className="tlacitko-obrys mt-5 w-full">
                Podrobně o úrovni {u.nazev}
              </Link>
            </li>
          ))}
        </ul>
        <p className="stitek mt-4">{STITEK_CENY}</p>
        <p className="mt-4 max-w-[42em]">Skládání stránek, schvalování a vlastní vzhled z úrovní Pokročilý a Advance si dnes vyzkoušíte v ukázce. Kdy je zapneme u vaší obce, napíšeme v nabídce.</p>
      </section>

      {/* Matice funkcí */}
      <section id="matice" aria-labelledby="porovnani-funkci" className="mt-24 scroll-mt-28">
        <h2 id="porovnani-funkci">Porovnání funkcí</h2>
        <p className="mt-3 md:hidden">Tabulku posunete do strany.</p>

        <div
          className="karta mt-6 overflow-x-auto p-3 md:p-5"
          role="region"
          aria-label="Porovnání tří úrovní, tabulku posuňte do strany"
          tabIndex={0}
        >
          <table className="w-full min-w-[620px] border-collapse text-left">
            <caption className="sr-only">Podrobné porovnání funkcí tří úrovní editoru</caption>
            <thead>
              <tr className="border-b-2 border-linka">
                <th scope="col" className="pb-4 pr-6 text-[17px] font-bold text-noc">
                  Funkce
                </th>
                {UROVNE.map((u) => (
                  <th key={u.klic} scope="col" className="pb-4 pr-6 text-[17px] font-bold text-noc">
                    {u.nazev}
                  </th>
                ))}
              </tr>
            </thead>
            {OBLASTI.map((oblast) => (
              <tbody key={oblast}>
                <tr>
                  <th scope="rowgroup" colSpan={4} className="border-b border-linka bg-plocha px-3 pb-2 pt-3 text-[18px] font-extrabold text-cerna">
                    {oblast}
                  </th>
                </tr>
                {MATICE.filter((r) => r.oblast === oblast).map((r) => (
                  <tr key={r.funkce} className="border-b border-linka">
                    <th scope="row" className="px-3 py-3 pr-6 font-normal text-text">
                      {r.funkce}
                    </th>
                    {r.hodnoty.map((h, j) => (
                      <td key={j} className="py-3 pr-6">
                        <Bunka h={h} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </section>

      {/* Role a bloky */}
      <div className="mt-24 grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="role-uzivatelu" >
          <h2 id="role-uzivatelu" >
            Role uživatelů
          </h2>
          <ul className="mt-6 space-y-3.5 divide-y divide-linka text-[17px]">
            {ROLE.map((r) => (
              <li key={r.role} className="pt-3.5 first:pt-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-bold text-text">{r.role}</span>
                  <span className="text-[16px] text-sediva">od úrovně {r.od}</span>
                </div>
                <p className="mt-1 text-[17px]">{r.coSmi}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="bloky-stranek" >
          <h2 id="bloky-stranek" >
            Bloky do stránek
          </h2>
          <ul className="mt-6 space-y-3.5 divide-y divide-linka text-[17px]">
            {BLOKY.map((b) => (
              <li key={b.nazev} className="pt-3.5 first:pt-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-bold text-text">{b.nazev}</span>
                  <span className="text-[16px] text-sediva">od úrovně {b.od}</span>
                </div>
                <p className="mt-1 text-[17px]">{b.k}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <VyzvaSekce
        nadpis="Pomůžeme vybrat správnou úroveň"
        perex="Napište, kolik lidí bude na webu pracovat a kolik má obec obyvatel. Doporučíme úroveň a pošleme nabídku."
      />
    </div>
  )
}
