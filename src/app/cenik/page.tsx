import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/komponenty/JsonLd'
import { KalkulackaCeniku } from '@/komponenty/KalkulackaCeniku'
import { StrankaHero } from '@/komponenty/StrankaHero'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import {
  CENY_WEBU,
  DIGITALNI_DOPLNKY,
  DOPLNKOVE_SLUZBY,
  HLASOVY_BOT,
  HODINOVKA_EXPERTA,
  POPLATEK_NASAZENI,
  cenaSekundyPausalu,
  cislo,
  kcSekunda,
  SOUCASTKY_CHYTRA_OBEC,
  STITEK_CENY,
  kc,
} from '@/lib/cenik'
import { Markdown } from '@/komponenty/Markdown'
import { casti, naHtml, nactiStranku } from '@/lib/obsah'
import { sluzbaJsonLd } from '@/lib/seo'

const stranka = nactiStranku('cenik')

/** Části ceníku přímo z obsah/prezentace/cenik.md, aby tabulky a podmínky byly jen na jednom místě. */
const CASTI = casti(stranka.telo).casti
const cast = (nadpis: string) => CASTI.find((c) => c.nadpis === nadpis)?.telo ?? ''
/** Text části do prvního nadpisu třetí úrovně. */
const bezPodnadpisu = (md: string) => md.split(/^### /m)[0] ?? ''

export const metadata: Metadata = {
  title: stranka.title,
  description: stranka.description,
  alternates: { canonical: '/cenik' },
}

const UROVNE_KARTY = [
  {
    klic: 'zaklad',
    nazev: 'Základ',
    podtitul: 'Píšu obsah',
    popis: 'Pro starostu nebo účetní, kteří mají na web hodinu až dvě týdně. Články, akce a dokumenty se vkládají do pevných míst šablony. 3 uživatelé.',
    cenaOd: CENY_WEBU.zaklad[0],
    nasazeni: POPLATEK_NASAZENI.zaklad,
    vyhody: [
      'Úřední deska s evidencí a archivem',
      'Mobilní aplikace pro občany',
      'Kontrola přístupnosti před publikací',
      'Hlídání zákonných lhůt',
      '3 uživatelé',
    ],
  },
  {
    klic: 'pokrocily',
    nazev: 'Pokročilý',
    podtitul: 'Skládám stránky',
    popis: 'Pro obce s pestřejším životem a spolky. Možnost přeskládat bloky, upravovat menu, schvalovat příspěvky a provozovat podweby organizací. 10 uživatelů.',
    cenaOd: CENY_WEBU.pokrocily[0],
    nasazeni: POPLATEK_NASAZENI.pokrocily,
    vyhody: [
      'Vše z úrovně Základ',
      'Skládání stránek z bloků knihovny',
      'Schvalovací kolečko před zveřejněním',
      'Až 3 podweby (škola, hasiči, knihovna)',
      '10 uživatelů',
    ],
  },
  {
    klic: 'advance',
    nazev: 'Advance',
    podtitul: 'Upravuji skoro vše',
    popis: 'Pro větší obce a města s vlastním vizuálním stylem. Volné rozvržení, vlastní barvy, písma, integrovaný AI asistent a neomezený počet uživatelů.',
    cenaOd: CENY_WEBU.advance[0],
    nasazeni: POPLATEK_NASAZENI.advance,
    vyhody: [
      'Vše z úrovně Pokročilý',
      'AI asistent odpovídající z dokumentů',
      'Vlastní barvy, písma a rozvržení',
      'Neomezený počet podwebů a uživatelů',
      'Vlastní kontakt s odpovědí do 4 hodin',
    ],
  },
] as const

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

export default function Cenik() {
  return (
    <div className="obal pb-24">
      <JsonLd data={sluzbaJsonLd()} />

      <StrankaHero
        nadpis="Ceník"
        popis="Cena webu závisí na počtu obyvatel a na úrovni editoru. Smlouva je na dobu neurčitou, prvních 30 dní je na zkoušku s vrácením celé částky a export dat je zdarma."
        tlacitka={[
          { href: '#kalkulacka', text: 'Spočítat orientační cenu', primarni: true },
          { href: '#ceny-podle-velikosti', text: 'Ceny podle velikosti obce' },
        ]}
      />

      {/* 3 úrovně webu */}
      <section aria-labelledby="urovne-webu" className="mt-14">
        <div className="max-w-[42em]">
          <h2 id="urovne-webu" className="mt-2 text-[28px] md:text-[36px]">
            Web obce podle úrovně editoru
          </h2>
          <p className="mt-3 text-[17px] text-sediva">
            Všechny tři úrovně počítají se zákonem o přístupnosti i s vyhláškou č. 515/2020 Sb. Liší se tím, kolik toho obec na webu smí měnit.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {UROVNE_KARTY.map((u) => (
            <div
              key={u.klic}
              className="flex flex-col justify-between border-t-2 border-cerna pt-5"
            >
              <div>
                <h3 className="text-[26px]">{u.nazev}</h3>
                <p className="mt-1 font-semibold">{u.podtitul}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-sediva">{u.popis}</p>

                <div className="mt-6 border-y border-linka py-4">
                  <span className="block text-[13px] text-sediva">Měsíčně od (do 500 obyvatel)</span>
                  <span className="text-[34px] font-extrabold text-noc">
                    {kc(u.cenaOd)}
                  </span>
                  <span className="block text-[13px] text-sediva">bez DPH, orientačně</span>
                  <span className="mt-2 block text-[13px] font-medium text-text">
                    Zavedení a spuštění: od {kc(u.nasazeni)}
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5 text-[15px]">
                  {u.vyhody.map((v) => (
                    <li key={v} className="flex items-start gap-2.5">
                      <span className="mt-1 size-2 rounded-full bg-akcent-tmavy shrink-0" aria-hidden="true" />
                      <span>{v}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-linka">
                <Link href={`/urovne/${u.klic}`} className="tlacitko-obrys w-full !min-h-11 text-center">
                  Podrobně o úrovni {u.nazev}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-plocha p-5 text-[15px]">
          <p className="text-sediva">
            Ceny pro větší obce jsou v tabulce níže. Městům nad 10 000 obyvatel pošleme cenu v nabídce.
          </p>
          <Link href="/urovne" className="font-semibold text-akcent-tmavy underline hover:no-underline">
            Porovnat všechny funkce
          </Link>
        </div>
      </section>

      {/* Úplné ceny podle velikosti obce a moduly navíc */}
      <section id="ceny-podle-velikosti" aria-labelledby="nadpis-ceny-podle-velikosti" className="mt-20 scroll-mt-28">
        <div className="max-w-[42em]">
          <h2 id="nadpis-ceny-podle-velikosti" className="mt-2 text-[28px] md:text-[36px]">
            Ceny podle velikosti obce
          </h2>
          <p className="mt-3 text-[17px] text-sediva">
            Cena závisí na počtu obyvatel a na úrovni editoru. Moduly Digitální úřad a Chytré budovy jdou přikoupit ke kterékoli úrovni. Pro obce nad 10 000 obyvatel cenu pošleme v nabídce.
          </p>
        </div>
        <div className="prosa mt-8 max-w-none">
          <h3 id="web-podle-urovne">Web obce podle úrovně editoru</h3>
          <Markdown html={naHtml(bezPodnadpisu(cast('Web obce podle úrovně editoru')).replace(/^Měsíčně bez DPH\..*$/m, ''), { nazev: 'Web obce podle úrovně editoru' })} />
          <h3 id="moduly-navic">Moduly navíc</h3>
          <Markdown html={naHtml(cast('Moduly navíc').replace(/^Měsíčně bez DPH, připočítává se k ceně webu\..*$/m, 'Připočítává se k ceně webu.'), { nazev: 'Moduly navíc' })} />
        </div>
        <p className="stitek mt-2">Měsíčně bez DPH. {STITEK_CENY}</p>
      </section>

      {/* Zavedení, hodinovka a doplňkové služby */}
      <section aria-labelledby="zavedeni-sluzby" className="mt-20">
        <div className="max-w-[42em]">
          <h2 id="zavedeni-sluzby" className="mt-2 text-[28px] md:text-[36px]">
            Zavedení webu a práce navíc
          </h2>
          <p className="mt-3 text-[17px] text-sediva">
            Web nastavíme, převedeme kontakty i úřední desku a obsluhu zaškolíme.
          </p>
        </div>

        <div className="mt-10 grid gap-12 md:grid-cols-2">
          {/* Jednorázové zavedení */}
          <div>
            <h3 className="text-[22px]">Poplatek za nasazení webu</h3>
            <p className="mt-3 text-[16px] text-sediva">
              Příprava webu od <strong>{kc(POPLATEK_NASAZENI.zaklad)}</strong> bez DPH podle zvolené úrovně:
            </p>
            <ul className="mt-6 space-y-3 text-[15px]">
              {[
                'Technická příprava a napojení domény obce, zabezpečení a HTTPS certifikát',
                'Výběr a nastavení šablony, naplnění obecními symboly a kontakty',
                'Převod základního obsahu a přesměrování starých adres',
                'Zprovoznění elektronické úřední desky a mobilní aplikace pro občany',
                'Zaškolení obsluhy: video kurz, u Pokročilého navíc 1 hodina online, u Advance 2 hodiny na místě',
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="mt-1.5 size-1.5 rounded-full bg-akcent-tmavy shrink-0" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Hodinová sazba experta */}
          <div>
            <h3 className="text-[22px]">Hodinová sazba experta: {HODINOVKA_EXPERTA} Kč</h3>
            <p className="mt-3 text-[16px] text-sediva">
              Grafika, pomoc se starým archivem nebo konzultace. Cena je bez DPH.
            </p>
            <div className="mt-6 space-y-3">
              {DOPLNKOVE_SLUZBY.slice(1).map((s) => (
                <div key={s.nazev} className="border-t border-linka pt-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-text">{s.nazev}</span>
                    <span className="text-[14px] font-bold text-akcent-tmavy">{s.cena}</span>
                  </div>
                  <p className="mt-1 text-[14px] text-sediva">{s.popis}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI hlasový bot na telefonní lince */}
      <section id="hlasovy-bot" aria-labelledby="nadpis-hlasovy-bot" className="mt-20 scroll-mt-28">
        <div className="max-w-[42em]">
          <h2 id="nadpis-hlasovy-bot" className="mt-2 text-[28px] md:text-[36px]">
            AI hlasový bot na telefonní lince
          </h2>
          <p className="mt-3 text-[17px] text-sediva">
            Bot zvedá hovory na lince obce a odpovídá volajícím. Účtuje se po sekundách, platí se jen čas, kdy bot skutečně hovoří s volajícím. Bez paušálu stojí sekunda {kcSekunda(HLASOVY_BOT.zaSekundu)}, s paušálem vychází levněji.
          </p>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li className="border border-linka bg-white flex flex-col rounded-xl p-7">
            <h3 className="text-[19px]">Bez paušálu</h3>
            <p className="mt-3 text-[32px] font-extrabold tracking-tight">
              {kcSekunda(HLASOVY_BOT.zaSekundu)}
              <span className="block text-[15px] font-normal text-sediva">za sekundu hovoru</span>
            </p>
            <p className="mt-4 text-[15px] text-sediva">Žádný měsíční poplatek. Hodí se na vyzkoušení nebo pro linku s málo hovory.</p>
          </li>
          {HLASOVY_BOT.pausaly.map((p) => (
            <li key={p.klic} className="border border-linka bg-white flex flex-col rounded-xl p-7">
              <h3 className="text-[19px]">Paušál {p.nazev}</h3>
              <p className="mt-3 text-[32px] font-extrabold tracking-tight">
                {kc(p.mesicne)}
                <span className="block text-[15px] font-normal text-sediva">měsíčně</span>
              </p>
              <ul className="mt-4 space-y-1.5 text-[15px] text-sediva">
                <li>
                  <strong className="text-text">{cislo(p.sekund)} sekund</strong> v ceně ({cislo(p.sekund / 60)} minut), zhruba {cislo(Math.round(p.sekund / HLASOVY_BOT.delkaHovoru))} hovorů po {HLASOVY_BOT.delkaHovoru / 60} minutách
                </li>
                <li>každá další sekunda {kcSekunda(p.dalsiSekunda)}</li>
                <li>při vyčerpání vychází sekunda na {kcSekunda(cenaSekundyPausalu(p))}</li>
              </ul>
            </li>
          ))}
        </ul>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {HLASOVY_BOT.pravidla.map((r) => (
            <li key={r} className="flex items-start gap-2.5 rounded-lg bg-plocha p-4 text-[16px]">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-akcent-tmavy" aria-hidden="true" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
        <p className="stitek mt-4">Měsíčně bez DPH. Účtuje se po sekundách. Nevyčerpané sekundy se nepřevádějí do dalšího měsíce. {STITEK_CENY}</p>
      </section>

      {/* Digitální doplňky */}
      <section id="digitalni-doplnky" aria-labelledby="nadpis-doplnky" className="mt-20 scroll-mt-28">
        <div className="max-w-[44em]">
          <h2 id="nadpis-doplnky" className="mt-2 text-[28px] md:text-[36px]">
            Další digitální služby pro úřad a občany
          </h2>
          <p className="mt-3 text-[17px] text-sediva">
            Doplňky jdou přikoupit ke kterékoli úrovni a kdykoli zrušit. Měsíční doplňky přičte i kalkulačka níže.
          </p>
        </div>
        <ul className="radky mt-8">
          {DIGITALNI_DOPLNKY.map((d) => (
            <li key={d.klic} className="gap-8 md:grid md:grid-cols-[1.2fr_2fr_11em]">
              <h3 className="text-[18px]">{d.nazev}</h3>
              <p className="mt-1 text-[16px] text-sediva md:mt-0">{d.popis}</p>
              <p className="mt-2 md:mt-0 md:text-right">
                <strong>od {kc(d.cenaOd)}</strong> <span className="block text-[15px] text-sediva">{d.jednotka}</span>
              </p>
            </li>
          ))}
        </ul>
        <p className="stitek mt-4">Ceny bez DPH. {STITEK_CENY}</p>
      </section>

      {/* Kalkulačka */}
      <section id="kalkulacka" aria-labelledby="nadpis-kalkulacka" className="mt-20 scroll-mt-28">
        <div className="max-w-[42em]">
          <h2 id="nadpis-kalkulacka" className="mt-2 text-[28px] md:text-[36px]">
            Spočítejte orientační cenu
          </h2>
          <p className="mt-3 text-[17px] text-sediva">
            Vyberte velikost obce a úroveň editoru. Přesnou nabídku pro radu pošleme na vyžádání.
          </p>
        </div>
        <KalkulackaCeniku />
      </section>

      {/* Katalog součástek pro chytrou obec */}
      <section id="soucastky" aria-labelledby="katalog-soucastky" className="mt-24 scroll-mt-28">
        <div className="max-w-[44em]">
          <h2 id="katalog-soucastky" className="mt-2 text-[28px] md:text-[36px]">
            Zařízení do obecních budov
          </h2>
          <p className="mt-3 text-[17px] text-sediva">
            Topení a čidla řídí brána v budově i bez internetu. U zámků a kamer to záleží na zařízení, v katalogu je to u každého napsané.
          </p>
        </div>

        <ul className="radky mt-8">
          {SOUCASTKY_CHYTRA_OBEC.filter((x) => x.cenaOd !== undefined).map((x) => (
            <li key={x.klic} className="gap-8 md:grid md:grid-cols-[1.2fr_2fr_11em]">
              <h3 className="text-[18px]">{x.nazev}</h3>
              <p className="mt-1 text-[16px] text-sediva md:mt-0">{x.prinos}</p>
              <p className="mt-2 md:mt-0 md:text-right">
                <strong>od {kc(x.cenaOd ?? 0)}</strong> <span className="block text-[15px] text-sediva">za {x.jednotka} bez DPH</span>
              </p>
            </li>
          ))}
        </ul>
        <p className="stitek mt-4">{STITEK_CENY}</p>
        <p className="mt-6">
          <Link href="/katalog" className="tlacitko">
            Celý katalog zařízení
          </Link>
        </p>
      </section>

      {/* Jak se platí a co v ceně není, z cenik.md */}
      <div className="mt-24 grid gap-6 md:grid-cols-2">
        <section aria-labelledby="jak-se-plati" className="border border-linka bg-white rounded-xl p-8">
          <h2 id="jak-se-plati" className="text-[26px] font-bold">
            Jak se platí
          </h2>
          <div className="prosa mt-4 max-w-none text-[16px]">
            <Markdown html={naHtml(cast('Jak se platí'))} />
          </div>
        </section>
        <section aria-labelledby="co-v-cene-neni" className="border border-linka bg-white rounded-xl p-8">
          <h2 id="co-v-cene-neni" className="text-[26px] font-bold">
            Co v ceně není
          </h2>
          <div className="prosa mt-4 max-w-none text-[16px]">
            <Markdown html={naHtml(cast('Co v ceně není'))} />
          </div>
        </section>
      </div>

      {/* Garance a férová smlouva */}
      <section aria-labelledby="podminky-zaruky" className="mt-24">
        <div className="na-tmave obzor relative isolate overflow-hidden rounded-xl bg-noc px-6 py-14 md:px-14 md:py-16">
          <h2 id="podminky-zaruky" className="mt-2 text-[28px] md:text-[36px]">
            Férové podmínky z naší smlouvy
          </h2>
          <p className="mt-3 max-w-[38em] text-[17px] text-white/90">
            Vzorovou smlouvu si můžete stáhnout a dát zkontrolovat.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PODMINKY_SMLOUVY.map((p) => (
              <div key={p.titul} className="sklo rounded-lg p-6">
                <h3 className="text-[20px] font-bold text-white">{p.titul}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/90">{p.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4 border-t border-white/10 pt-6">
            <Link href="/ke-stazeni" className="tlacitko">
              Stáhnout vzorovou smlouvu a podklady
            </Link>
            <Link href="/kontakt" className="tlacitko-obrys">
              Požádat o nezávaznou nabídku
            </Link>
          </div>
        </div>
      </section>

      <VyzvaSekce
        nadpis="Připravíme nabídku pro vaši obec"
        perex="Napište počet obyvatel a které části chcete. Pošleme písemnou nabídku pro jednání rady."
      />
    </div>
  )
}
