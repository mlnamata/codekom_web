import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { JsonLd } from '@/komponenty/JsonLd'
import { Karusel } from '@/komponenty/Karusel'
import { Odhaleni } from '@/komponenty/Odhaleni'
import { OdznakAi } from '@/komponenty/OdznakAi'
import { Snimek } from '@/komponenty/Snimek'
import { CENY_WEBU, STITEK_CENY, kc } from '@/lib/cenik'
import { odkazAplikace, odkazDema } from '@/lib/demo'
import { nactiStranku } from '@/lib/obsah'
import { sablonyGalerie } from '@/lib/sablony'
import { organizaceJsonLd } from '@/lib/seo'
import { UROVNE } from '@/lib/urovne'

const uvod = nactiStranku('uvod')

export const metadata: Metadata = {
  title: uvod.title,
  description: uvod.description,
  alternates: { canonical: '/' },
}

const MODULY = [
  ['Web a úřední deska', 'Povinně zveřejňované informace ve struktuře podle vyhlášky č. 515/2020 Sb. a deska s evidencí vyvěšení a sejmutí.'],
  ['Aplikace pro občany', 'Oznámení a krizová hlášení v mobilu, vždy jen to nejzávažnější.'],
  ['Digitální úřad', 'Poplatky, rezervace sálu, hlášení závad a podání. Peníze jdou přímo na účet obce.'],
  ['Chytré budovy', 'Topení a čidla, která fungují i bez internetu.'],
  ['AI asistent', 'Odpovídá z dokumentů obce, cituje je a řekne, že je umělá inteligence.'],
]

const DUVODY = [
  ['Méně práce pro starostu a účetní', 'Základní úroveň editoru je navržená pro člověka, který má na web jednu až dvě hodiny týdně. Články, akce a dokumenty se píší do pevných míst šablony, rozvržení nejde rozbít. Lhůty hlídá systém.'],
  ['Úřední deska, na kterou se dá spolehnout', 'Dokument, který už na desce visel, nejde smazat. Každá změna se uloží jako nová verze. Po posledním dni vyvěšení dokument přejde do archivu, nebo z webu zmizí, je-li označený „Po sejmutí nezveřejňovat“.'],
  ['Přístupnost podle zákona a data v EU', 'Web stavíme podle WCAG 2.2 AA, zákon o přístupnosti (č. 99/2019 Sb.) vyžaduje úroveň 2.1 AA. Editor nepustí do publikace změnu, která přístupnost rozbije. Data jsou v EU a AI asistent běží na serveru v ČR.'],
  ['Férové podmínky', 'Obec může smlouvu vypovědět kdykoli i bez udání důvodu. Prvních 30 dní je zkušební doba s vrácením celé ceny. Export dat je zdarma. Úřední deska běží i tehdy, když obec přestane platit.'],
]

const KROKY = [
  ['Výběr šablony', 'Vyberete jednu z 23 šablon a jednu ze 3 barevných variant. Doporučíme tři podle velikosti a charakteru obce.'],
  ['Přizpůsobení a převod', 'Šablonu upravíme podle znaku, barev a fotek obce. Ze starého webu převedeme stránky a úřední desku s původním dnem vyvěšení.'],
  ['Školení', 'Podle úrovně editoru video kurz, online hodina nebo dvě hodiny na místě.'],
  ['Spuštění', 'Web zapneme, až ho obec zkontroluje. Doména zůstává na obci a prvních 30 dní je zkušební doba s vrácením celé ceny.'],
]

const H2 = 'text-[30px] md:text-[40px]'

export default function Uvod() {
  const sablony = sablonyGalerie()
  const demo = odkazDema('naves', 0)
  const aplikace = odkazAplikace()

  return (
    <>
      <JsonLd data={organizaceJsonLd()} />

      <section className="na-tmave relative isolate overflow-hidden bg-noc">
        <figure className="absolute inset-0 -z-10 m-0">
          <Image src="/fotky/uvod-cesta.webp" alt="Zatáčející se asfaltová cesta mezi loukami a stromy za východu slunce, nad údolím se válí ranní mlha." fill priority sizes="100vw" className="object-cover object-bottom" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,33,27,0.95)_0%,rgba(13,33,27,0.78)_50%,rgba(13,33,27,0.2)_100%)]" aria-hidden="true" />
        </figure>
        <div className="obal py-16 md:py-24">
          <h1 className="max-w-[15ch] text-[40px] leading-[1.06] md:text-[60px]">Web, úřední deska a aplikace pro vaši obec</h1>
          <p className="mt-5 max-w-[34em] text-[18px] text-white/90 md:text-[20px]">
            Pro starosty, účetní i správce webu, od vsi po město. Ukážeme vám cestu od dnešního webu k novému a úřední desku převedeme za vás.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/ukazky" className="tlacitko w-full sm:w-auto">
              Prohlédnout 23 šablon
            </Link>
            {demo ? (
              <a href={demo} className="tlacitko-obrys w-full sm:w-auto" rel="noopener noreferrer">
                Otevřít ukázkovou obec
              </a>
            ) : null}
            {aplikace ? (
              <a href={aplikace} className="tlacitko-obrys w-full sm:w-auto" rel="noopener noreferrer">
                Vyzkoušet aplikaci
              </a>
            ) : null}
          </div>
          <p className="mt-8 max-w-[40em] text-[16px] text-white/85">
            Od {kc(CENY_WEBU.zaklad[0])} měsíčně bez DPH pro obec do 500 obyvatel. Výpověď kdykoli, prvních 30 dní na zkoušku. {STITEK_CENY}
          </p>
        </div>
      </section>

      <section aria-labelledby="produkt" className="py-16 md:py-24">
        <div className="obal">
          <h2 id="produkt" className={H2}>
            Co uvidí občan a co úřad
          </h2>
          <p className="mt-3 max-w-[38em] text-sediva">Snímky jsou z běžící ukázky smyšlené obce Javoří Lhota.</p>

          <Odhaleni className="mt-10 grid gap-8 md:grid-cols-[1fr_250px] md:items-start">
            <figure className="m-0">
              <Image src="/produkt/uredni-deska.webp" alt="Úřední deska obce: filtr podle kategorie a tabulka vyvěšených dokumentů s číslem jednacím, dnem vyvěšení a sejmutí." width={1600} height={1075} sizes="(min-width: 768px) 760px, 100vw" className="h-auto w-full rounded-lg border border-linka" />
              <figcaption className="mt-3 max-w-[40em] text-[16px] text-sediva">
                <strong className="font-semibold text-text">Úřední deska na webu.</strong> Dokument se sám objeví i sejme v zadaný den a obec má záznam o vyvěšení.
              </figcaption>
            </figure>
            <figure className="m-0 max-w-[250px]">
              <Image src="/produkt/aplikace-prehled.webp" alt="Aplikace na telefonu: nahoře krizové hlášení o vodě, pod ním poplatky k úhradě a články obce." width={640} height={1312} sizes="250px" className="h-auto w-full rounded-lg border border-linka" />
              <figcaption className="mt-3 text-[16px] text-sediva">
                <strong className="font-semibold text-text">Aplikace.</strong> Nejzávažnější hlášení je vždy nahoře.
              </figcaption>
            </figure>
          </Odhaleni>

          <Odhaleni className="mt-14 grid gap-8 md:grid-cols-[1fr_2.6fr] md:items-start">
            <div>
              <h3 className="text-[22px]">Administrace pro úřad</h3>
              <p className="mt-3 text-sediva">Po přihlášení je vidět, co čeká: nahlášené závady, žádosti o sál a dokumenty, kterým končí vyvěšení. Nový dokument na desku je jeden formulář.</p>
              <p className="mt-4">
                <Link href="/urovne" className="odkaz">
                  Co jde v administraci upravit
                </Link>
              </p>
            </div>
            <Image src="/produkt/administrace.webp" alt="Přehled administrace obce: platné krizové hlášení, seznam věcí k vyřízení a počty dokumentů, závad a rezervací." width={1600} height={1075} sizes="(min-width: 768px) 730px, 100vw" className="h-auto w-full rounded-lg border border-linka" />
          </Odhaleni>
        </div>
      </section>

      <section aria-labelledby="sablony" className="na-tmave obzor py-16 md:py-20">
        <div className="obal">
          <h2 id="sablony" className={H2}>
            23 šablon, každá ve třech barvách
          </h2>
          <p className="mt-3 max-w-[40em] text-white/85">Všechny ukazují stejnou obec a stejný obsah, takže je snadno porovnáte. Liší se rozvržením, písmem a barvami.</p>
          <div className="mt-8">
            <Karusel popis="Karusel šablon" popisPasu="Seznam 23 šablon">
              {sablony.map((s) => (
                <li key={s.klic} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)]">
                  <Link href={`/ukazky/${s.klic}`} className="group block no-underline">
                    <Snimek src={s.palety[0]!.snimek} alt={`Úvodní stránka šablony ${s.nazev} pro obec Javoří Lhota, paleta ${s.palety[0]!.nazev}.`} sizes="(min-width: 1240px) 360px, (min-width: 640px) 50vw, 85vw" />
                    <span className="mt-3 block text-[20px] font-bold group-hover:underline">{s.nazev}</span>
                    <span className="block text-[16px] text-white/80 first-letter:uppercase">{s.proKoho}</span>
                  </Link>
                </li>
              ))}
            </Karusel>
          </div>
          <p className="mt-4">
            <Link href="/ukazky" className="tlacitko-obrys">
              Všechny šablony na jedné stránce
            </Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="moduly" className="py-16 md:py-24">
        <div className="obal grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="moduly" className={H2}>
              Z čeho se to skládá
            </h2>
            <p className="mt-3 text-sediva">Začít jde s webem a deskou. Další části přidáte, až je budete potřebovat.</p>
            <p className="mt-5">
              <Link href="/co-umime" className="odkaz">
                Co která část umí a co ne
              </Link>
            </p>
          </div>
          <dl className="radky m-0">
            {MODULY.map(([nazev, text]) => (
              <div key={nazev} className="sm:grid sm:grid-cols-[13em_1fr] sm:gap-6">
                <dt className="font-bold">{nazev}</dt>
                <dd className="m-0 text-sediva">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="urovne" className="bg-plocha py-16 md:py-24">
        <div className="obal">
          <h2 id="urovne" className={H2}>
            Tři úrovně editoru podle toho, kolik máte času
          </h2>
          <p className="mt-3 max-w-[40em] text-sediva">Úroveň určuje, co obec smí na webu měnit. Na vyšší přejdete kdykoli a obsah zůstane.</p>
          <ul className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {UROVNE.map((u) => (
              <li key={u.klic} className="flex flex-col border-t-2 border-cerna pt-5">
                <h3 className="text-[24px]">{u.nazev}</h3>
                <p className="mt-1 font-semibold">{u.princip}</p>
                <p className="mt-3 flex-1 text-[16px] text-sediva">{u.popis}</p>
                <p className="mt-5 text-[22px] font-bold">
                  od {kc(u.ceny[0])}
                  <span className="block text-[15px] font-normal text-sediva">měsíčně bez DPH, obec do 500 obyvatel, {u.uzivatele.toLocaleLowerCase('cs-CZ')}</span>
                </p>
                <p className="mt-3">
                  <Link href={`/urovne/${u.klic}`} className="odkaz">
                    Co umí úroveň {u.nazev}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
          <p className="stitek mt-8">
            {STITEK_CENY} Další velikosti obcí jsou v{' '}
            <Link href="/cenik" className="underline">
              ceníku
            </Link>
            .
          </p>
        </div>
      </section>

      <section aria-labelledby="duvody" className="py-16 md:py-24">
        <div className="obal">
          <h2 id="duvody" className={H2}>
            Na co se můžete spolehnout
          </h2>
          <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
            {DUVODY.map(([nadpis, text]) => (
              <div key={nadpis}>
                <h3 className="text-[22px]">{nadpis}</h3>
                <p className="mt-3 text-sediva">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="spoluprace" className="border-t border-linka py-16 md:py-24">
        <div className="obal grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="spoluprace" className={H2}>
              Od první zprávy ke spuštění webu
            </h2>
            <p className="mt-5">
              <Link href="/prechod" className="odkaz">
                Celý postup přechodu
              </Link>
            </p>
          </div>
          <ol className="radky m-0 list-none p-0">
            {KROKY.map(([nadpis, text], i) => (
              <li key={nadpis} className="grid grid-cols-[2.5em_1fr]">
                <span className="font-bold text-akcent-tmavy" aria-hidden="true">
                  {i + 1}.
                </span>
                <div>
                  <h3 className="text-[19px]">{nadpis}</h3>
                  <p className="mt-1 text-sediva">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="napiste" className="na-tmave relative isolate -mb-24 overflow-hidden bg-noc">
        <figure className="absolute inset-0 -z-10 m-0">
          <Image src="/foto/sablona-19-mikroregion.webp" alt="Široké údolí v podhůří Šumavy se čtyřmi vesničkami spojenými silničkami, podzim." fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,33,27,0.92)_0%,rgba(13,33,27,0.72)_60%,rgba(13,33,27,0.35)_100%)]" aria-hidden="true" />
          <figcaption className="absolute bottom-4 right-4 z-10 m-0">
            <OdznakAi />
          </figcaption>
        </figure>
        <div className="obal py-20 md:py-28">
          <h2 id="napiste" className={H2}>
            Napište nám
          </h2>
          <p className="mt-3 max-w-[34em] text-[18px] text-white/90">Napište, jak se obec jmenuje a co se vám na dnešním webu nelíbí. Odpovíme a pošleme nabídku, kterou můžete předložit radě.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/kontakt" className="tlacitko">
              Kontakt a nabídka
            </Link>
            <Link href="/ke-stazeni" className="tlacitko-obrys">
              Podklady pro radu
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
