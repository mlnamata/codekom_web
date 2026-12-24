import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { JsonLd } from '@/komponenty/JsonLd'
import { KartyUrovni } from '@/komponenty/KartyUrovni'
import { Karusel } from '@/komponenty/Karusel'
import { Markdown } from '@/komponenty/Markdown'
import { velkymPismenem } from '@/lib/text'
import { Praxe } from '@/komponenty/Praxe'
import { Snimek } from '@/komponenty/Snimek'
import { Vyveska } from '@/komponenty/Vyveska'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import { CENA_BUDOVY, CENA_URADU, CENY_WEBU, DIGITALNI_DOPLNKY, STITEK_CENY, kc } from '@/lib/cenik'
import { odkazAdministrace, odkazAplikace, odkazDema } from '@/lib/demo'
import { naHtml, nactiStranku } from '@/lib/obsah'
import { sablonyGalerie } from '@/lib/sablony'
import { organizaceJsonLd } from '@/lib/seo'

const uvod = nactiStranku('uvod')

export const metadata: Metadata = {
  title: uvod.title,
  description: uvod.description,
  alternates: { canonical: '/' },
}

const cenaAsistenta = DIGITALNI_DOPLNKY.find((d) => d.klic === 'ai-asistent')!.cenaOd

/** Moduly s cenou z ceníku, ať starosta hned vidí, co je v základu a co se přikupuje. */
const MODULY: { nazev: string; text: string; cena: string; dodatek: string; cedule: 'modra' | 'bila' | 'zluta' | 'obrys' }[] = [
  { nazev: 'Web a úřední deska', text: 'Povinně zveřejňované informace ve struktuře podle vyhlášky č. 515/2020 Sb. a deska s evidencí vyvěšení a sejmutí.', cena: `od ${kc(CENY_WEBU.zaklad[0])}`, dodatek: 'měsíčně', cedule: 'modra' },
  { nazev: 'Aplikace pro občany', text: 'Oznámení a krizová hlášení v mobilu, vždy jen to nejzávažnější.', cena: 'v ceně webu', dodatek: 've všech úrovních', cedule: 'bila' },
  { nazev: 'Digitální úřad', text: 'Poplatky, rezervace sálu, hlášení závad a podání. Peníze jdou přímo na účet obce.', cena: `od ${kc(CENA_URADU[0])}`, dodatek: 'měsíčně navíc', cedule: 'zluta' },
  { nazev: 'Chytré budovy', text: 'Topení a čidla, která fungují i bez internetu.', cena: 'připravujeme', dodatek: `předběžně od ${kc(CENA_BUDOVY)} měsíčně za budovu`, cedule: 'obrys' },
  { nazev: 'AI asistent', text: 'Odpovídá z dokumentů obce, cituje je a řekne, že je umělá inteligence.', cena: 'připravujeme', dodatek: `bude v úrovni Advance, jinak od ${kc(cenaAsistenta)}`, cedule: 'obrys' },
]

const DUVODY = [
  { nadpis: 'Méně práce pro starostu a účetní', text: 'Základní úroveň editoru je navržená pro člověka, který má na web jednu až dvě hodiny týdně. Články, akce a dokumenty se píší do pevných míst šablony, rozvržení nejde rozbít. Konec vyvěšení na úřední desce hlídá systém.' },
  { nadpis: 'Úřední deska, na kterou se dá spolehnout', text: 'Dokument, který už na desce visel, nejde smazat. Každá změna se uloží jako nová verze. Po posledním dni vyvěšení dokument přejde do archivu, nebo z webu zmizí, je-li označený „Po sejmutí nezveřejňovat“.' },
  { nadpis: 'Přístupnost podle zákona a data v EU', text: 'Web stavíme podle WCAG 2.2 AA, zákon o přístupnosti (č. 99/2019 Sb.) vyžaduje úroveň 2.1 AA. Obrázek bez popisu editor neuloží a barevné varianty šablon mají ověřený kontrast. Data obce zůstávají v Evropské unii.' },
  { nadpis: 'Férové podmínky', text: 'Obec může smlouvu vypovědět kdykoli i bez udání důvodu. Prvních 30 dní je zkušební doba s vrácením celé ceny. Export dat je zdarma. Úřední deska běží i tehdy, když obec přestane platit.' },
]

const KROKY = [
  ['Výběr šablony', 'Vyberete jednu z 23 šablon a jednu ze 3 barevných variant. Doporučíme tři podle velikosti a charakteru obce.'],
  ['Přizpůsobení a převod', 'Šablonu upravíme podle znaku, barev a fotek obce. Ze starého webu převedeme stránky a úřední desku s původním dnem vyvěšení.'],
  ['Školení', 'Podle úrovně editoru příručka krok za krokem, hodina online nebo dvě hodiny na místě.'],
  ['Spuštění', 'Web zapneme, až ho obec zkontroluje. Doména zůstává na obci a prvních 30 dní je zkušební doba s vrácením celé ceny.'],
]

/** Otázky z obsah/prezentace/faq.md, na které se starosta ptá před prvním telefonátem. */
const OTAZKY = ['Můžeme to nejdřív vyzkoušet?', 'Přijdeme o dokumenty ze starého webu?', 'Zůstane nám doména?', 'Co když na úřední desce uděláme chybu?', 'Kdo nám pomůže, když něco nefunguje?', 'Můžeme od vás zase odejít?']

function vyberOtazek(): { otazka: string; html: string }[] {
  const bloky = nactiStranku('faq').telo.split(/^### /m)
  return OTAZKY.flatMap((otazka) => {
    const blok = bloky.find((b) => b.startsWith(otazka))
    return blok ? [{ otazka, html: naHtml((blok.slice(otazka.length).split(/^## /m)[0] ?? '').trim()) }] : []
  })
}

export default function Uvod() {
  const sablony = sablonyGalerie()
  const demo = odkazDema('naves', 0)
  const aplikace = odkazAplikace()
  const administrace = odkazAdministrace('zaklad')

  return (
    <>
      <JsonLd data={organizaceJsonLd()} />

      {/* Pod modrou oblohou krajina přes celou šířku a v ní vývěska, kterou si jde vyzkoušet */}
      <section className="uvod na-tmave">
        <div className="uvod-krajina" aria-hidden="true">
          <Image src="/fotky/uvod-cesta.webp" alt="" fill priority sizes="100vw" />
        </div>
        <div className="obal uvod-mrizka">
          <div className="uvod-text">
            <h1>Web, úřední deska a aplikace pro vaši obec</h1>
            <p className="mt-6 max-w-[32em] md:text-[21px]">Pro starosty, účetní i administrátory obcí a měst všech velikostí. Úřední deska hlídá lhůty sama, obsah píšete do hotové šablony a cenu vidíte předem.</p>
            <p className="mt-4 text-[24px] font-extrabold text-akcent">Ukážeme vám cestu.</p>
            <div className="mb-8 mt-7 flex flex-wrap gap-3">
              <Link href="/cenik#kalkulacka" className="tlacitko w-full sm:w-auto">
                Spočítat cenu pro obec
              </Link>
              <Link href="/ukazky" className="tlacitko-obrys w-full sm:w-auto">
                Prohlédnout 23 šablon
              </Link>
            </div>
            <p className="uvod-cena">
              Od {kc(CENY_WEBU.zaklad[0])} měsíčně bez DPH, 30 dní na vyzkoušení s vrácením celé ceny, výpověď kdykoli.
              <span className="stitek mt-1 block">{STITEK_CENY}</span>
            </p>
          </div>
          <div className="uvod-deska sloupky">
            <Vyveska />
          </div>
        </div>
      </section>

      <section aria-labelledby="sablony" className="pas pas-nebe overflow-x-clip">
        <div className="obal">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <div className="max-w-[44em]">
              <h2 id="sablony">Podívejte se, jak bude web vypadat</h2>
              <p className="perex">Všech 23 šablon na smyšlené obci Javoří Lhota se 684 obyvateli. Obsah je ve všech stejný, liší se rozvržení, písmo a barvy.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {demo ? (
                <a href={demo} className="tlacitko" rel="noopener noreferrer">
                  Otevřít živou ukázku
                </a>
              ) : null}
              {aplikace ? (
                <a href={aplikace} className="tlacitko-obrys" rel="noopener noreferrer">
                  Vyzkoušet aplikaci
                </a>
              ) : null}
            </div>
          </div>
          <div className="mt-10">
            <Karusel popis="Karusel šablon" popisPasu="Seznam 23 šablon">
              {sablony.map((s) => (
                <li key={s.klic}>
                  <Link href={`/ukazky/${s.klic}`} className="group block no-underline">
                    <Snimek src={s.palety[0]!.snimek} alt={`Úvodní stránka šablony ${s.nazev} pro obec Javoří Lhota, paleta ${s.palety[0]!.nazev}.`} sizes="(min-width: 1280px) 860px, (min-width: 768px) 70vw, 86vw" />
                    <span className="mt-5 flex flex-wrap items-baseline gap-x-5">
                      <span className="text-[30px] font-extrabold text-cerna group-hover:underline">{s.nazev}</span>
                      <span>{velkymPismenem(s.proKoho)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </Karusel>
          </div>
        </div>
      </section>

      <section aria-labelledby="praxe" className="pas pas-deska na-tmave">
        <div className="obal">
          <h2 id="praxe">Tři věci, které budete dělat nejčastěji</h2>
          <p className="perex">Snímky jsou z běžící ukázky smyšlené obce Javoří Lhota. Administraci si můžete proklikat bez přihlášení.</p>
          <Praxe />
          {administrace ? (
            <p className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a href={administrace} className="tlacitko" rel="noopener noreferrer">
                Vyzkoušet administraci
              </a>
              <Link href="/prirucky/redaktor" className="odkaz font-bold">
                Přečíst příručku redaktora
              </Link>
            </p>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="moduly" className="pas">
        <div className="obal">
          <h2 id="moduly">Jeden systém místo několika dodavatelů</h2>
          <p className="perex">Začnete webem. Další moduly přidáte, až je budete potřebovat.</p>
          <ul className="zed">
            {MODULY.map((m) => (
              <li key={m.nazev} className={`zed-${m.cedule}`}>
                <h3>{m.nazev}</h3>
                <p className="zed-text">{m.text}</p>
                <p className="zed-cena">
                  <strong>{m.cena}</strong> {m.dodatek}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-2">
            <p className="stitek">Ceny bez DPH, obec do 500 obyvatel. {STITEK_CENY}</p>
            <Link href="/co-umime" className="odkaz font-bold text-akcent-tmavy">
              Co moduly umí a co nedělají
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="duvody" className="pas pas-noc na-tmave">
        <div className="obal">
          <h2 id="duvody">Proč si obec vybere CodeKom</h2>
          <div className="duvody">
            {DUVODY.map((d) => (
              <div key={d.nadpis}>
                <h3 className="text-[26px] tracking-[-0.025em] md:text-[38px] md:leading-[1.08]">{d.nadpis}</h3>
                <p className="max-md:mt-3 md:text-[20px]">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="urovne" className="pas">
        <div className="obal">
          <h2 id="urovne">Kolik času na web máte?</h2>
          <p className="perex">Podle toho zvolíte úroveň editoru. Přístupnost ani povinné části webu nejde rozbít v žádné z nich a na vyšší úroveň přejdete kdykoli.</p>
          <div className="mt-10 md:mt-4">
            <KartyUrovni />
          </div>
        </div>
      </section>

      <section aria-labelledby="spoluprace" className="pas pas-nebe overflow-x-clip">
        <div className="obal">
          <h2 id="spoluprace">Od první zprávy ke spuštění webu</h2>
          <ol className="kroky mt-10 md:mt-14">
            {KROKY.map(([nadpis, text]) => (
              <li key={nadpis}>
                <h3 className="text-[25px] tracking-[-0.015em]">{nadpis}</h3>
                <p className="mt-2">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10">
            <Link href="/prechod" className="tlacitko-obrys">
              Celý postup přechodu
            </Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="otazky" className="obal grid gap-8 pt-16 md:grid-cols-[5fr_7fr] md:gap-20 md:pt-28">
        <div>
          <h2 id="otazky">Na co se starostové ptají</h2>
          <p className="mt-6">
            <Link href="/ke-stazeni#caste-otazky" className="odkaz font-bold text-akcent-tmavy">
              Všechny časté otázky
            </Link>
          </p>
        </div>
        <div className="prosa max-w-none">
          {vyberOtazek().map((o) => (
            <details key={o.otazka} className="otazka">
              <summary>
                <h3>{o.otazka}</h3>
              </summary>
              <div className="odpoved">
                <Markdown html={o.html} />
              </div>
            </details>
          ))}
        </div>
      </section>

      <VyzvaSekce nadpis="Připravíme nabídku pro radu" />
    </>
  )
}
