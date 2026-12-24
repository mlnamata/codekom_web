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
  PRIPRAVUJEME,
  TEXT_PRIPRAVUJEME,
  cislo,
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
    nazev: 'Modul navíc, připočítává se k ceně webu',
    radky: [
      { funkce: 'Digitální úřad', hodnoty: od(CENA_URADU) },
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
  'Zaškolení: příručka redaktora, u Pokročilého navíc 1 hodina online, u Advance 2 hodiny na místě',
]

const DOSTUPNE = DIGITALNI_DOPLNKY.filter((d) => !PRIPRAVUJEME.has(d.klic))

/** Služby, které ještě neběží. Mají vlastní oddíl na konci, aby se nepletly s tím, co jde objednat. */
const PRIPRAVOVANE = [
  { klic: 'budovy', nazev: 'Chytré budovy', popis: 'Topení podle rozvrhu a rezervací, čidla a zámky s časovým kódem. Zařízení a montáž se platí zvlášť.', cena: `od ${kc(CENA_BUDOVY)}`, jednotka: 'měsíčně za budovu' },
  { klic: 'hlasovy-bot', nazev: 'AI hlasový bot na telefonní lince', popis: 'Zvedá hovory, řekne, že je umělá inteligence, odpovídá z dokumentů obce a na přání přepojí na úřad.', cena: `od ${kc(HLASOVY_BOT.pausaly[0]!.mesicne)}`, jednotka: `měsíčně, ${cislo(HLASOVY_BOT.pausaly[0]!.sekund / 60)} minut hovorů` },
  ...DIGITALNI_DOPLNKY.filter((d) => PRIPRAVUJEME.has(d.klic)).map((d) => ({ klic: d.klic, nazev: d.nazev, popis: d.popis, cena: `od ${kc(d.cenaOd)}`, jednotka: d.jednotka })),
]

const OBSAH_STRANKY: [string, string][] = [
  ['#kalkulacka', 'Kalkulačka'],
  ['#ceny-podle-velikosti', 'Tabulka cen'],
  ['#nasazeni', 'Nasazení a služby'],
  ['#podminky', 'Platba a podmínky'],
  ['#pripravujeme', 'Co připravujeme'],
]

export default function Cenik() {
  const email = udajFirmy('e-mail')
  const kontakt = [email, udajFirmy('telefon')].filter(Boolean).join(', ')
  return (
    <>
      <JsonLd data={sluzbaJsonLd()} />

      <StrankaHero nadpis="Ceník webu pro obec" popis="Cena závisí na dvou věcech: kolik má obec obyvatel a kterou úroveň editoru zvolí. Všechny ceny jsou orientační, bez DPH, přesnou pošleme v písemné nabídce pro radu." />

      <nav aria-label="Obsah ceníku" className="bg-smalt text-white na-tmave">
        <ul className="obal flex flex-wrap gap-x-9 py-2">
          {OBSAH_STRANKY.map(([href, text]) => (
            <li key={href}>
              <a href={href} className="odkaz !min-h-12 font-bold !no-underline hover:!underline">
                {text}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="kalkulacka" aria-labelledby="nadpis-kalkulacka" className="pas pas-nebe scroll-mt-16">
        <div className="obal">
        <div>
          <h2 id="nadpis-kalkulacka">Spočítejte cenu pro svou obec</h2>
          <p className="perex">Výsledek vytisknete jako podklad pro radu i s návrhem usnesení, nebo z něj uděláte text poptávky.</p>
        </div>
        <noscript>
          <p className="mt-6 rounded-lg bg-white p-5">Kalkulačka potřebuje zapnutý JavaScript. Všechny ceny jsou i v tabulce o kousek níž.</p>
        </noscript>
        <KalkulackaCeniku email={email} kontakt={kontakt} />
        </div>
      </section>

      <section id="ceny-podle-velikosti" aria-labelledby="nadpis-ceny-podle-velikosti" className="pas scroll-mt-16">
        <div className="obal">
        <h2 id="nadpis-ceny-podle-velikosti">Ceny podle velikosti obce</h2>
        <p className="perex">Modul Digitální úřad jde přikoupit ke kterékoli úrovni. Obcím nad 10&nbsp;000 obyvatel cenu pošleme v nabídce.</p>
        <div className="mt-8">
          <Srovnani popis="Měsíční ceny webu a modulu Digitální úřad podle velikosti obce" prvni="Měsíčně bez DPH" sloupce={VELIKOSTI.map((v) => pevneTisice(v.nazev))} skupiny={TABULKA_CEN} />
        </div>
        <p className="mt-5 max-w-[42em]">
          Ve všech úrovních je úřední deska s archivem, povinně zveřejňované informace a aplikace pro občany. <Link href="/urovne" className="font-semibold text-akcent-tmavy underline">Porovnat funkce úrovní</Link>
        </p>
        <div className="prosa mt-4">
          <Markdown html={naHtml(cast('Moduly navíc').replace(/^(\||Měsíčně bez DPH).*$/gm, '').trim())} />
        </div>
        <p className="stitek mt-3">Měsíčně bez DPH. {STITEK_CENY}</p>
        </div>
      </section>

      <section id="nasazeni" aria-labelledby="nadpis-nasazeni" className="pas scroll-mt-28 !pt-0">
        <div className="obal">
        <h2 id="nadpis-nasazeni">Nasazení a jednorázové služby</h2>
        <div className="mt-10 grid items-start gap-12 md:grid-cols-[5fr_7fr] md:gap-20">
          <div className="rounded-xl bg-akcent p-7 text-cerna md:p-10">
            <h3 className="text-[28px]">Co je v ceně nasazení</h3>
            <p className="mt-2">
              Základ od {kc(POPLATEK_NASAZENI.zaklad)}, Pokročilý od {kc(POPLATEK_NASAZENI.pokrocily)}, Advance od {kc(POPLATEK_NASAZENI.advance)}. Platí se jednou.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-cerna">
              {NASAZENI.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <ul className="grid gap-x-14 gap-y-9 lg:grid-cols-2">
            {[...DOPLNKOVE_SLUZBY, ...DOSTUPNE.map((d) => ({ nazev: d.nazev, cena: `od ${kc(d.cenaOd)} ${d.jednotka}`, popis: d.popis }))].map((s) => (
              <li key={s.nazev}>
                <h3 className="text-[25px] tracking-[-0.015em]">{s.nazev}</h3>
                <p className="mt-1 text-[20px] font-extrabold text-akcent-tmavy">{s.cena}</p>
                <p className="mt-1 text-[16px]">{s.popis}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="stitek mt-6">Ceny bez DPH. {STITEK_CENY}</p>
        </div>
      </section>

      <section id="podminky" aria-labelledby="podminky-zaruky" className="pas pas-noc na-tmave scroll-mt-16">
        <div className="obal">
        <h2 id="podminky-zaruky">Platba a podmínky smlouvy</h2>
        <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {PODMINKY_SMLOUVY.map((p) => (
            <div key={p.titul}>
              <h3 className="text-[25px] tracking-[-0.015em]">{p.titul}</h3>
              <p className="mt-2">{p.text}</p>
            </div>
          ))}
          <div>
            <h3 className="text-[25px] tracking-[-0.015em]">Jak se platí</h3>
            <div className="prosa mt-2">
              <Markdown html={naHtml(cast('Jak se platí'))} />
            </div>
          </div>
          <div>
            <h3 className="text-[25px] tracking-[-0.015em]">Co v ceně není</h3>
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
        </div>
      </section>

      <section id="pripravujeme" aria-labelledby="nadpis-pripravujeme" className="pas scroll-mt-16 !pb-0">
        <div className="obal">
        <h2 id="nadpis-pripravujeme">Co připravujeme</h2>
        <p className="perex">{TEXT_PRIPRAVUJEME}</p>
        <ul className="obrysy mt-10">
          {PRIPRAVOVANE.map((d) => (
            <li key={d.klic}>
              <h3 className="text-[21px]">{d.nazev}</h3>
              <p className="mt-2 text-[17px]">{d.popis}</p>
              <p className="mt-auto pt-4 text-[17px]">
                <strong>{d.cena}</strong> {d.jednotka}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          Zařízení do budov (hlavice, zámky, čidla, webkamery) mají vlastní přehled:{' '}
          <Link href="/katalog" className="odkaz font-bold text-akcent-tmavy">
            Celý katalog zařízení
          </Link>
        </p>
        </div>
      </section>

      <VyzvaSekce nadpis="Připravíme nabídku pro vaši obec" perex="Napište velikost obce a moduly, o které máte zájem. Pošleme písemnou nabídku s přesnou cenou pro jednání rady." />
    </>
  )
}
