import type { Metadata } from 'next'
import Link from 'next/link'
import { KartyUrovni } from '@/komponenty/KartyUrovni'
import { Srovnani } from '@/komponenty/Srovnani'
import { StrankaHero } from '@/komponenty/StrankaHero'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import { BLOKY, MATICE, ROLE, UROVNE } from '@/lib/urovne'

export const metadata: Metadata = {
  title: 'Tři úrovně editoru webu obce – CodeKom',
  description:
    'Základ: píšu obsah. Pokročilý: skládám stránky. Advance: upravuji skoro vše. Porovnání funkcí, rolí a cen všech tří úrovní editoru.',
  alternates: { canonical: '/urovne' },
}

const OBLASTI = [...new Set(MATICE.map((r) => r.oblast))]

export default function Urovne() {
  return (
    <div className="obal">
      <StrankaHero nadpis="Co chcete na webu sami ovládat" popis="Úroveň určuje, co obec smí na webu změnit. Úřední deska a povinné části webu jsou ve všech úrovních stejné. Na vyšší úroveň přejdete kdykoli a obsah zůstane." />

      <section aria-labelledby="tri-urovne" className="mt-12">
        <h2 id="tri-urovne" className="sr-only">
          Přehled tří úrovní editoru
        </h2>
        <KartyUrovni />
        <p className="mt-4 max-w-[42em]">Úpravu menu, skládání úvodní stránky, podweby, ankety a vlastní barvy si dnes vyzkoušíte v ukázce. Kdy je zapneme u vaší obce, napíšeme v nabídce.</p>
      </section>

      {/* Matice funkcí */}
      <section id="matice" aria-labelledby="porovnani-funkci" className="mt-24 scroll-mt-28">
        <h2 id="porovnani-funkci">Porovnání funkcí</h2>
        <div className="mt-6">
          <Srovnani popis="Porovnání funkcí tří úrovní editoru" sloupce={UROVNE.map((u) => u.nazev)} skupiny={OBLASTI.map((o) => ({ nazev: o, radky: MATICE.filter((r) => r.oblast === o) }))} />
        </div>
        <p className="mt-6 max-w-[42em]">
          Vlastní podstránky, fotogalerie, jazykové verze, naplánované zveřejnění a další věci, které zatím hotové nejsou, najdete v části{' '}
          <Link href="/co-umime#co-pripravujeme" className="text-akcent-tmavy underline">
            Co připravujeme
          </Link>
          .
        </p>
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
                  <span className="text-[16px] text-sediva">{r.stav ? `${r.stav}, ` : ''}od úrovně {r.od}</span>
                </div>
                <p className="mt-1 text-[17px]">{r.coSmi}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="bloky-stranek" >
          <h2 id="bloky-stranek" >
            Bloky úvodní stránky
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
