import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/komponenty/JsonLd'
import { KalkulackaCeniku } from '@/komponenty/KalkulackaCeniku'
import { Srovnani } from '@/komponenty/Srovnani'
import { StrankaHero } from '@/komponenty/StrankaHero'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import {
  CENA_BUDOVY,
  CENA_URADU,
  DIGITALNI_DOPLNKY,
  DOPLNKOVE_SLUZBY,
  HLASOVY_BOT,
  POPLATEK_NASAZENI,
  cislo,
  kcSekunda,
  STITEK_CENY,
  VELIKOSTI,
  kc,
  pevneTisice,
} from '@/lib/cenik'
import { Markdown } from '@/komponenty/Markdown'
import { casti, naHtml, nactiStranku } from '@/lib/obsah'
import { udajFirmy } from '@/lib/firma'
import { sluzbaJsonLd } from '@/lib/seo'
import { UROVNE } from '@/lib/urovne'

const stranka = nactiStranku('cenik')

/** Části ceníku přímo z obsah/prezentace/cenik.md, aby tabulky a podmínky byly jen na jednom místě. */
const CASTI = casti(stranka.telo).casti
const cast = (nadpis: string) => CASTI.find((c) => c.nadpis === nadpis)?.telo ?? ''

const od = (ceny: readonly number[]) => ceny.map((c) => `od ${kc(c)}`)
/** Tabulka se skládá ze společného ceníku, stejné ceny počítá i kalkulačka. */
const TABULKA_CEN = [
  { nazev: 'Web obce podle úrovně editoru', radky: UROVNE.map((u) => ({ funkce: u.nazev, hodnoty: od(u.ceny) })) },
  {
    nazev: 'Moduly navíc, připočítávají se k ceně webu',
    radky: [
      { funkce: 'Digitální úřad', hodnoty: od(CENA_URADU) },
      { funkce: 'Chytré budovy, za každou budovu', hodnoty: od(VELIKOSTI.map(() => CENA_BUDOVY)) },
    ],
  },
]

export const metadata: Metadata = {
  title: stranka.title,
  description: stranka.description,
  alternates: { canonical: '/cenik' },
}

const PODMINKY_SMLOUVY = [
  {
    titul: 'Smlouva na dobu neurčitou',
    text: 'Obec může smlouvu vypovědět kdykoli i bez udání důvodu. Výpovědní doba je 3 měsíce u roční licence a 1 měsíc u měsíčního předplatného, začíná prvním dnem měsíce po doručení výpovědi.',
  },
  {
    titul: '30 dní zkušební doba',
    text: 'Prvních 30 dní od zpřístupnění služby je zkušební doba. Vypoví-li obec smlouvu ve zkušební době, vrátíme celou zaplacenou cenu do 14 dní.',
  },
  {
    titul: 'Export dat je vždy zdarma',
    text: 'Export dat je zdarma a za ukončení smlouvy se nic neplatí. Po skončení smlouvy zůstane služba 30 dní v režimu jen pro čtení.',
  },
  {
    titul: 'Úřední deska funguje dál',
    text: 'Při prodlení s platbou delším než 30 dní po upomínce můžeme službu omezit na režim jen pro čtení. Úřední deska, krizová hlášení a export dat zůstávají vždy funkční.',
  },
]

const NASAZENI = [
  'Technická příprava, napojení domény obce a certifikát HTTPS',
  'Nastavení šablony, znak a kontakty obce',
  'Převod základního obsahu a přesměrování starých adres',
  'Spuštění elektronické úřední desky a aplikace pro občany',
  'Zaškolení: video kurz, u Pokročilého navíc 1 hodina online, u Advance 2 hodiny na místě',
]

const OBSAH_STRANKY: [string, string][] = [
  ['#kalkulacka', 'Kalkulačka'],
  ['#ceny-podle-velikosti', 'Tabulka cen'],
  ['#nasazeni', 'Nasazení a služby'],
  ['#digitalni-doplnky', 'Digitální doplňky'],
  ['#hlasovy-bot', 'Hlasový bot'],
  ['#podminky', 'Platba a podmínky'],
]

export default function Cenik() {
  const email = udajFirmy('e-mail')
  const kontakt = [email, udajFirmy('telefon')].filter(Boolean).join(', ')
  return (
    <div className="obal pb-4">
      <JsonLd data={sluzbaJsonLd()} />

      <StrankaHero nadpis="Ceník webu pro obec" popis="Cena závisí na dvou věcech: kolik má obec obyvatel a kterou úroveň editoru zvolí. Všechny ceny jsou orientační, bez DPH, přesnou pošleme v písemné nabídce pro radu." />

      <nav aria-label="Obsah ceníku" className="mt-5">
        <ul className="flex flex-wrap gap-x-6">
          {OBSAH_STRANKY.map(([href, text]) => (
            <li key={href}>
              <a href={href} className="odkaz font-semibold text-akcent-tmavy">
                {text}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="kalkulacka" aria-labelledby="nadpis-kalkulacka" className="mt-10 scroll-mt-24">
        <div className="max-w-[42em]">
          <h2 id="nadpis-kalkulacka">Spočítejte cenu pro svou obec</h2>
          <p className="mt-3">Výsledek vytisknete jako podklad pro radu i s návrhem usnesení, nebo z něj uděláte text poptávky.</p>
        </div>
        <noscript>
          <p className="mt-6 rounded-lg bg-plocha p-5">Kalkulačka potřebuje zapnutý JavaScript. Všechny ceny jsou i v tabulce o kousek níž.</p>
        </noscript>
        <KalkulackaCeniku email={email} kontakt={kontakt} />
      </section>

      <section id="ceny-podle-velikosti" aria-labelledby="nadpis-ceny-podle-velikosti" className="mt-20 scroll-mt-24">
        <h2 id="nadpis-ceny-podle-velikosti">Ceny podle velikosti obce</h2>
        <p className="mt-3 max-w-[42em]">Moduly Digitální úřad a Chytré budovy jdou přikoupit ke kterékoli úrovni. Obcím nad 10&nbsp;000 obyvatel cenu pošleme v nabídce.</p>
        <div className="mt-8">
          <Srovnani popis="Měsíční ceny webu a modulů podle velikosti obce" prvni="Měsíčně bez DPH" sloupce={VELIKOSTI.map((v) => pevneTisice(v.nazev))} skupiny={TABULKA_CEN} />
        </div>
        <p className="mt-5 max-w-[42em]">
          Ve všech úrovních je úřední deska s archivem, povinně zveřejňované informace a aplikace pro občany. <Link href="/urovne" className="font-semibold text-akcent-tmavy underline">Porovnat funkce úrovní</Link>
        </p>
        <div className="prosa mt-4">
          <Markdown html={naHtml(cast('Moduly navíc').replace(/^(\||Měsíčně bez DPH).*$/gm, '').trim())} />
        </div>
        <p className="stitek mt-3">Měsíčně bez DPH. {STITEK_CENY}</p>
        <p className="mt-4">
          Zařízení do budov (hlavice, zámky, čidla, webkamery) mají vlastní přehled:{' '}
          <Link href="/katalog" className="odkaz font-bold text-akcent-tmavy">
            Celý katalog zařízení
          </Link>
        </p>
      </section>

      <section id="nasazeni" aria-labelledby="nadpis-nasazeni" className="mt-20 scroll-mt-24">
        <h2 id="nadpis-nasazeni">Nasazení a jednorázové služby</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-[1fr_1.25fr] md:gap-14">
          <div>
            <h3 className="text-[23px]">Co je v ceně nasazení</h3>
            <p className="mt-2">
              Základ od {kc(POPLATEK_NASAZENI.zaklad)}, Pokročilý od {kc(POPLATEK_NASAZENI.pokrocily)}, Advance od {kc(POPLATEK_NASAZENI.advance)}. Platí se jednou.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-akcent-tmavy">
              {NASAZENI.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <ul className="border-t-2 border-noc">
            {DOPLNKOVE_SLUZBY.map((s) => (
              <li key={s.nazev} className="border-b border-linka py-4">
                <h3 className="text-[19px]">{s.nazev}</h3>
                <p className="font-bold text-akcent-tmavy">{s.cena}</p>
                <p className="mt-1 text-[16px]">{s.popis}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="stitek mt-4">Ceny bez DPH. {STITEK_CENY}</p>
      </section>

      <section id="digitalni-doplnky" aria-labelledby="nadpis-doplnky" className="mt-20 scroll-mt-24">
        <h2 id="nadpis-doplnky">Další digitální služby pro úřad a občany</h2>
        <p className="mt-3 max-w-[42em]">Doplňky jdou přikoupit ke kterékoli úrovni a kdykoli zrušit. Měsíční doplňky přičte i kalkulačka.</p>
        <ul className="mt-8 border-t-2 border-noc">
          {DIGITALNI_DOPLNKY.map((d) => (
            <li key={d.klic}>
              <details className="radek-ceny">
                <summary>
                  <h3>{d.nazev}</h3>
                  <span className="radek-ceny-cena">
                    od {kc(d.cenaOd)} <span>{d.jednotka}</span>
                  </span>
                </summary>
                <p>{d.popis}</p>
              </details>
            </li>
          ))}
        </ul>
        <p className="stitek mt-4">Ceny bez DPH. {STITEK_CENY}</p>
      </section>

      <section id="hlasovy-bot" aria-labelledby="nadpis-hlasovy-bot" className="mt-20 scroll-mt-24">
        <h2 id="nadpis-hlasovy-bot">AI hlasový bot na telefonní lince</h2>
        <p className="mt-3 max-w-[42em]">Bot zvedá hovory na lince obce a odpovídá volajícím. Účtuje se po sekundách a platí se jen čas, kdy bot skutečně hovoří s volajícím.</p>
        <div className="mt-8">
          <Srovnani
            popis="Ceny hlasového bota"
            prvni="Varianta"
            sloupce={['Měsíčně', 'V ceně', 'Další sekunda']}
            skupiny={[
              {
                radky: [
                  { funkce: 'Bez paušálu', hodnoty: ['nic', 'nic, hodí se na vyzkoušení', kcSekunda(HLASOVY_BOT.zaSekundu)] },
                  ...HLASOVY_BOT.pausaly.map((p) => ({ funkce: `Paušál ${p.nazev}`, hodnoty: [kc(p.mesicne), `${cislo(p.sekund / 60)} minut (${cislo(p.sekund)} sekund)`, kcSekunda(p.dalsiSekunda)] })),
                ],
              },
            ]}
          />
        </div>
        <div className="prosa mt-6 max-w-none">
          <ul>
            {HLASOVY_BOT.pravidla.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <p className="stitek mt-4">Bez DPH. Nevyčerpané sekundy se nepřevádějí do dalšího měsíce. {STITEK_CENY}</p>
      </section>

      <section id="podminky" aria-labelledby="podminky-zaruky" className="mt-20 scroll-mt-24">
        <h2 id="podminky-zaruky">Platba a podmínky smlouvy</h2>
        <div className="mt-8 grid gap-x-14 gap-y-9 md:grid-cols-2">
          {PODMINKY_SMLOUVY.map((p) => (
            <div key={p.titul}>
              <h3 className="text-[21px]">{p.titul}</h3>
              <p className="mt-2">{p.text}</p>
            </div>
          ))}
          <div>
            <h3 className="text-[21px]">Jak se platí</h3>
            <div className="prosa mt-2">
              <Markdown html={naHtml(cast('Jak se platí'))} />
            </div>
          </div>
          <div>
            <h3 className="text-[21px]">Co v ceně není</h3>
            <div className="prosa mt-2">
              <Markdown html={naHtml(cast('Co v ceně není'))} />
            </div>
          </div>
        </div>
        <p className="mt-8">
          <Link href="/ke-stazeni" className="tlacitko-obrys">
            Stáhnout vzorovou smlouvu
          </Link>
        </p>
      </section>

      <VyzvaSekce nadpis="Připravíme nabídku pro vaši obec" perex="Napište velikost obce a moduly, o které máte zájem. Pošleme písemnou nabídku s přesnou cenou pro jednání rady." />
    </div>
  )
}
