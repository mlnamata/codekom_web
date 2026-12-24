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
    <>
      <StrankaHero nadpis="Co chcete na webu sami ovládat" popis="Úroveň určuje, co obec smí na webu změnit. Úřední deska a povinné části webu jsou ve všech úrovních stejné. Na vyšší úroveň přejdete kdykoli a obsah zůstane." />

      <section aria-labelledby="tri-urovne" className="obal pt-12">
        <h2 id="tri-urovne" className="sr-only">
          Přehled tří úrovní editoru
        </h2>
        <KartyUrovni />
        <p className="mt-4 max-w-[42em]">Podweby, ankety a vlastní barvy si dnes vyzkoušíte v ukázce. Kdy je zapneme u vaší obce, napíšeme v nabídce.</p>
      </section>

      {/* Matice funkcí */}
      <section id="matice" aria-labelledby="porovnani-funkci" className="obal scroll-mt-16 pt-20 md:pt-28">
        <h2 id="porovnani-funkci">Porovnání funkcí</h2>
        <div className="mt-6">
          <Srovnani popis="Porovnání funkcí tří úrovní editoru" sloupce={UROVNE.map((u) => u.nazev)} skupiny={OBLASTI.map((o) => ({ nazev: o, radky: MATICE.filter((r) => r.oblast === o) }))} />
        </div>
        <p className="mt-6 max-w-[42em]">
          Fotogalerie, jazykové verze, naplánované zveřejnění a další věci, které zatím hotové nejsou, najdete v části{' '}
          <Link href="/co-umime#co-pripravujeme" className="text-akcent-tmavy underline">
            Co připravujeme
          </Link>
          .
        </p>
      </section>

      {/* Role a bloky */}
      <div className="pas pas-nebe mt-20 md:mt-28">
        <div className="obal grid gap-16 lg:grid-cols-2 lg:gap-24">
        <section aria-labelledby="role-uzivatelu">
          <h2 id="role-uzivatelu" className="md:!text-[40px]">
            Role uživatelů
          </h2>
          <ul className="mt-8 grid gap-6 text-[17px]">
            {ROLE.map((r) => (
              <li key={r.role} className="min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[21px] font-extrabold text-cerna">{r.role}</span>
                  <span className="text-[16px] font-semibold text-noc">{r.stav ? `${r.stav}, ` : ''}od úrovně {r.od}</span>
                </div>
                <p className="mt-1 text-[17px]">{r.coSmi}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="bloky-stranek">
          <h2 id="bloky-stranek" className="md:!text-[40px]">
            Bloky úvodní stránky
          </h2>
          <ul className="mt-8 grid gap-6 text-[17px]">
            {BLOKY.map((b) => (
              <li key={b.nazev} className="min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[21px] font-extrabold text-cerna">{b.nazev}</span>
                  <span className="text-[16px] font-semibold text-noc">od úrovně {b.od}</span>
                </div>
                <p className="mt-1 text-[17px]">{b.k}</p>
              </li>
            ))}
          </ul>
        </section>
        </div>
      </div>

      <VyzvaSekce
        nadpis="Pomůžeme vybrat správnou úroveň"
        perex="Napište, kolik lidí bude na webu pracovat a kolik má obec obyvatel. Doporučíme úroveň a pošleme nabídku."
      />
    </>
  )
}
