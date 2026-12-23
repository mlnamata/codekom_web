import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { JsonLd } from '@/komponenty/JsonLd'
import { Karusel } from '@/komponenty/Karusel'
import { Markdown } from '@/komponenty/Markdown'
import { Snimek } from '@/komponenty/Snimek'
import { Vyveska } from '@/komponenty/Vyveska'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import { CENA_BUDOVY, CENA_URADU, CENY_WEBU, DIGITALNI_DOPLNKY, STITEK_CENY, kc } from '@/lib/cenik'
import { odkazAplikace, odkazDema } from '@/lib/demo'
import { naHtml, nactiStranku } from '@/lib/obsah'
import { sablonyGalerie } from '@/lib/sablony'
import { organizaceJsonLd } from '@/lib/seo'
import { UROVNE } from '@/lib/urovne'

const uvod = nactiStranku('uvod')

export const metadata: Metadata = {
  title: uvod.title,
  description: uvod.description,
  alternates: { canonical: '/' },
}

const cenaAsistenta = DIGITALNI_DOPLNKY.find((d) => d.klic === 'ai-asistent')!.cenaOd

/** Moduly s cenou z ceníku, ať starosta hned vidí, co je v základu a co se přikupuje. */
const MODULY: { nazev: string; text: string; cena: string; dodatek: string }[] = [
  { nazev: 'Web a úřední deska', text: 'Povinně zveřejňované informace ve struktuře podle vyhlášky č. 515/2020 Sb. a deska s evidencí vyvěšení a sejmutí.', cena: `od ${kc(CENY_WEBU.zaklad[0])}`, dodatek: 'měsíčně' },
  { nazev: 'Aplikace pro občany', text: 'Oznámení a krizová hlášení v mobilu, vždy jen to nejzávažnější.', cena: 'v ceně webu', dodatek: 've všech úrovních' },
  { nazev: 'Digitální úřad', text: 'Poplatky, rezervace sálu, hlášení závad a podání. Peníze jdou přímo na účet obce.', cena: `od ${kc(CENA_URADU[0])}`, dodatek: 'měsíčně navíc' },
  { nazev: 'Chytré budovy', text: 'Topení a čidla, která fungují i bez internetu.', cena: 'připravujeme', dodatek: `předběžně od ${kc(CENA_BUDOVY)} měsíčně za budovu` },
  { nazev: 'AI asistent', text: 'Odpovídá z dokumentů obce, cituje je a řekne, že je umělá inteligence.', cena: 'připravujeme', dodatek: `bude v úrovni Advance, jinak od ${kc(cenaAsistenta)}` },
]

const DUVODY = [
  { nadpis: 'Méně práce pro starostu a účetní', text: 'Základní úroveň editoru je navržená pro člověka, který má na web jednu až dvě hodiny týdně. Články, akce a dokumenty se píší do pevných míst šablony, rozvržení nejde rozbít. Lhůty hlídá systém.' },
  { nadpis: 'Úřední deska, na kterou se dá spolehnout', text: 'Dokument, který už na desce visel, nejde smazat. Každá změna se uloží jako nová verze. Po posledním dni vyvěšení dokument přejde do archivu, nebo z webu zmizí, je-li označený „Po sejmutí nezveřejňovat“.' },
  { nadpis: 'Přístupnost podle zákona a data v EU', text: 'Web stavíme podle WCAG 2.2 AA, zákon o přístupnosti (č. 99/2019 Sb.) vyžaduje úroveň 2.1 AA. Editor nepustí do publikace změnu, která přístupnost rozbije. Data obce zůstávají v Evropské unii.' },
  { nadpis: 'Férové podmínky', text: 'Obec může smlouvu vypovědět kdykoli i bez udání důvodu. Prvních 30 dní je zkušební doba s vrácením celé ceny. Export dat je zdarma. Úřední deska běží i tehdy, když obec přestane platit.' },
]

const KROKY = [
  ['Výběr šablony', 'Vyberete jednu z 23 šablon a jednu ze 3 barevných variant. Doporučíme tři podle velikosti a charakteru obce.'],
  ['Přizpůsobení a převod', 'Šablonu upravíme podle znaku, barev a fotek obce. Ze starého webu převedeme stránky a úřední desku s původním dnem vyvěšení.'],
  ['Školení', 'Podle úrovně editoru video kurz, online hodina nebo dvě hodiny na místě.'],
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

  return (
    <>
      <JsonLd data={organizaceJsonLd()} />

      {/* Vlevo sdělení, vpravo cesta a prosklená vývěska, kterou si jde vyzkoušet */}
      <section className="grid lg:min-h-[660px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
        <div className="uvod-text na-tmave flex flex-col justify-center bg-noc">
          <h1 className="text-[38px] font-[850] leading-[1.06] md:text-[56px]">Web, úřední deska a aplikace pro vaši obec</h1>
          <p className="mt-5 max-w-[34em] md:text-[20px]">Pro starosty, účetní i administrátory obcí a měst všech velikostí. Úřední deska hlídá lhůty sama, obsah píšete do hotové šablony a cenu vidíte předem.</p>
          <p className="mt-4 text-[22px] font-extrabold text-akcent">Ukážeme vám cestu.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/cenik#kalkulacka" className="tlacitko w-full sm:w-auto">
              Spočítat cenu pro obec
            </Link>
            <Link href="/ukazky" className="tlacitko-obrys w-full sm:w-auto">
              Prohlédnout 23 šablon
            </Link>
          </div>
          <p className="mt-7 max-w-[34em]">
            Od {kc(CENY_WEBU.zaklad[0])} měsíčně bez DPH, 30 dní na vyzkoušení s vrácením celé ceny, výpověď kdykoli.
            <span className="stitek mt-1 block">{STITEK_CENY}</span>
          </p>
        </div>
        <div className="relative isolate flex items-center justify-center overflow-hidden px-4 py-10 md:px-10 lg:justify-start lg:px-12">
          <Image src="/fotky/uvod-cesta.webp" alt="" fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="-z-10 object-cover object-[32%_50%]" />
          <Vyveska />
        </div>
      </section>

      <section aria-labelledby="sablony" className="obal pt-16 md:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div className="max-w-[38em]">
            <h2 id="sablony">Podívejte se, jak bude web vypadat</h2>
            <p className="mt-3">Všech 23 šablon na smyšlené obci Javoří Lhota se 684 obyvateli. Obsah je ve všech stejný, liší se rozvržení, písmo a barvy.</p>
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
        <div className="mt-8">
          <Karusel popis="Karusel šablon" popisPasu="Seznam 23 šablon">
            {sablony.map((s) => (
              <li key={s.klic} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc((100%-24px)/2)]">
                <Link href={`/ukazky/${s.klic}`} className="group block no-underline">
                  <Snimek src={s.palety[0]!.snimek} alt={`Úvodní stránka šablony ${s.nazev} pro obec Javoří Lhota, paleta ${s.palety[0]!.nazev}.`} sizes="(min-width: 1080px) 500px, (min-width: 640px) 50vw, 85vw" />
                  <span className="mt-3 block text-[22px] font-extrabold group-hover:underline">{s.nazev}</span>
                  <span className="block text-sediva">{s.proKoho}</span>
                </Link>
              </li>
            ))}
          </Karusel>
        </div>
      </section>

      <section aria-labelledby="produkt" className="obal pt-16 md:pt-24">
        <h2 id="produkt">Co uvidí občan a co úřad</h2>
        <p className="mt-3 max-w-[38em]">Snímky z běžící ukázky smyšlené obce Javoří Lhota.</p>
        <div className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-[1fr_260px]">
          <div className="grid content-start gap-10">
            <figure className="m-0">
              <Image src="/produkt/administrace.webp" alt="Přehled administrace obce: platné krizové hlášení, seznam věcí k vyřízení a počty dokumentů, závad a rezervací." width={1600} height={1075} sizes="(min-width: 1080px) 720px, 100vw" className="h-auto w-full rounded-lg border border-linka" />
              <figcaption className="mt-3 max-w-[38em]">
                <strong>Úřad</strong> po přihlášení vidí, co čeká: nahlášené závady, žádosti o sál a dokumenty, kterým končí vyvěšení.
              </figcaption>
            </figure>
            <figure className="m-0">
              <Image src="/produkt/uredni-deska.webp" alt="Úřední deska obce: filtr podle kategorie a tabulka vyvěšených dokumentů s číslem jednacím, dnem vyvěšení a sejmutí." width={1600} height={1075} sizes="(min-width: 1080px) 720px, 100vw" className="h-auto w-full rounded-lg border border-linka" />
              <figcaption className="mt-3 max-w-[38em]">
                <strong>Občan na webu</strong> najde na desce dokument podle kategorie nebo čísla jednacího.
              </figcaption>
            </figure>
          </div>
          <div className="grid max-w-[260px] content-start gap-10">
            <figure className="m-0">
              <Image src="/produkt/aplikace-prehled.webp" alt="Aplikace na telefonu: nahoře krizové hlášení o vodě, pod ním poplatky k úhradě a články obce." width={640} height={1312} sizes="260px" className="h-auto w-full rounded-lg border border-linka" />
              <figcaption className="mt-3">
                <strong>V aplikaci</strong> je nejzávažnější hlášení vždy nahoře.
              </figcaption>
            </figure>
            <figure className="m-0">
              <Image src="/produkt/aplikace-nahlasit.webp" alt="Aplikace na telefonu: formulář pro nahlášení závady." width={640} height={1312} sizes="260px" className="h-auto w-full rounded-lg border border-linka" />
              <figcaption className="mt-3">
                <strong>Závadu</strong> nahlásí přímo z místa.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section aria-labelledby="moduly" className="mt-16 bg-plocha py-16 md:mt-24 md:py-24">
        <div className="obal">
          <h2 id="moduly">Jeden systém místo několika dodavatelů</h2>
          <p className="mt-3 max-w-[38em]">Začnete webem. Další moduly přidáte, až je budete potřebovat.</p>
          <ul className="mt-8 border-t-2 border-noc">
            {MODULY.map((m) => (
              <li key={m.nazev} className="grid gap-x-8 gap-y-1 border-b border-[#b9c2ce] py-5 md:grid-cols-[230px_1fr_210px] md:items-baseline">
                <h3 className="text-[22px]">{m.nazev}</h3>
                <p>{m.text}</p>
                <p className="md:text-right">
                  <span className="text-[20px] font-extrabold text-noc">{m.cena}</span> <span className="text-[16px] text-sediva md:block">{m.dodatek}</span>
                </p>
              </li>
            ))}
          </ul>
          <p className="stitek mt-4">
            Ceny bez DPH, obec do 500 obyvatel. {STITEK_CENY}
          </p>
          <p className="mt-6">
            <Link href="/co-umime" className="odkaz font-bold text-akcent-tmavy">
              Co moduly umí a co nedělají
            </Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="duvody" className="obal pt-16 md:pt-24">
        <h2 id="duvody" className="max-w-[18ch]">
          Proč si obec vybere CodeKom
        </h2>
        <div className="mt-8 grid gap-x-14 gap-y-9 md:grid-cols-2">
          {DUVODY.map((d) => (
            <div key={d.nadpis}>
              <h3 className="text-[23px]">{d.nadpis}</h3>
              <p className="mt-2">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="urovne" className="obal pt-16 md:pt-24">
        <h2 id="urovne">Kolik času na web máte?</h2>
        <p className="mt-3 max-w-[38em]">Podle toho zvolíte úroveň editoru. Přístupnost ani povinné části webu nejde rozbít v žádné z nich a na vyšší úroveň přejdete kdykoli.</p>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {UROVNE.map((u) => (
            <li key={u.klic} className="karta flex flex-col p-6">
              <h3 className="text-[26px]">{u.nazev}</h3>
              <p className="mt-1 font-bold">{u.proKoho}</p>
              <p className="mt-3 flex-1">{u.popis}</p>
              <p className="mt-5">
                <span className="text-[26px] font-extrabold text-noc">od {kc(u.ceny[0])}</span>
                <span className="block text-[16px] text-sediva">měsíčně, {u.uzivatele.toLocaleLowerCase('cs-CZ')}</span>
              </p>
              <Link href={`/urovne/${u.klic}`} className="odkaz mt-2 font-bold text-akcent-tmavy">
                Co umí úroveň {u.nazev}
              </Link>
            </li>
          ))}
        </ul>
        <p className="stitek mt-4">Ceny bez DPH, obec do 500 obyvatel. {STITEK_CENY}</p>
      </section>

      <section aria-labelledby="spoluprace" className="obal pt-16 md:pt-24">
        <h2 id="spoluprace">Od první zprávy ke spuštění webu</h2>
        <ol className="kroky mt-8">
          {KROKY.map(([nadpis, text]) => (
            <li key={nadpis}>
              <h3 className="text-[22px]">{nadpis}</h3>
              <p className="mt-1.5">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6">
          <Link href="/prechod" className="odkaz font-bold text-akcent-tmavy">
            Celý postup přechodu
          </Link>
        </p>
      </section>

      <section aria-labelledby="otazky" className="obal grid gap-8 pt-16 md:grid-cols-[300px_1fr] md:gap-14 md:pt-24">
        <div>
          <h2 id="otazky">Na co se starostové ptají</h2>
          <p className="mt-4">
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

      <div className="obal">
        <VyzvaSekce nadpis="Připravíme nabídku pro radu" />
      </div>
    </>
  )
}
