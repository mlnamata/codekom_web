import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import { STITEK_CENY, VELIKOSTI, kc } from '@/lib/cenik'
import { odkazAdministrace } from '@/lib/demo'
import { MATICE, UROVNE } from '@/lib/urovne'

export const dynamicParams = false
export const generateStaticParams = () => UROVNE.map((u) => ({ uroven: u.klic }))

export async function generateMetadata({ params }: { params: Promise<{ uroven: string }> }): Promise<Metadata> {
  const { uroven } = await params
  const u = UROVNE.find((x) => x.klic === uroven)
  if (!u) return {}
  return {
    title: `Úroveň editoru ${u.nazev} – CodeKom`,
    description: `${u.princip}. ${u.popis}`.slice(0, 155),
    alternates: { canonical: `/urovne/${u.klic}` },
  }
}

export default async function DetailUrovne({ params }: { params: Promise<{ uroven: string }> }) {
  const { uroven } = await params
  const i = UROVNE.findIndex((x) => x.klic === uroven)
  const u = UROVNE[i]
  if (!u) notFound()

  const vyssi = UROVNE[i + 1]
  const nizsi = UROVNE[i - 1]
  const navic = vyssi ? MATICE.filter((r) => r.hodnoty[i] !== r.hodnoty[i + 1]) : []
  const admin = odkazAdministrace(u.klic)

  return (
    <div className="obal">
      <nav aria-label="Drobečková navigace" className="pt-6 text-[14px] text-sediva">
        <Link href="/urovne" className="inline-flex min-h-11 items-center underline hover:text-text hover:no-underline">
          Úrovně
        </Link>
        <span className="mx-2 text-linka" aria-hidden="true">
          /
        </span>
        <span aria-current="page" className="font-medium text-text">
          {u.nazev}
        </span>
      </nav>

      <h1 className="mt-2 text-[38px] md:text-[56px]">Úroveň {u.nazev}</h1>
      <div className="mt-4 grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <div>
          <p className="text-[21px]">{u.popis}</p>
          <h2 className="mt-8 !text-[24px]">Pro koho je</h2>
          <p className="mt-2">{u.proKoho}</p>
          <h2 className="mt-6 !text-[24px]">Uživatelé a podpora</h2>
          <p className="mt-2">
            {u.uzivatele}. {u.podpora}
          </p>
          <p className="mt-8">
            <Link href={`/cenik?u=${u.klic}#kalkulacka`} className="tlacitko">
              Spočítat cenu s úrovní {u.nazev}
            </Link>
          </p>
        </div>
        <aside aria-label="Ceny úrovně">
          <h2 className="!text-[24px]">Cena podle velikosti obce</h2>
          <ul className="mt-4 border-t-2 border-noc">
            {VELIKOSTI.map((v, j) => (
              <li key={v.klic} className="flex items-baseline justify-between gap-4 border-b border-linka py-3">
                <span>{v.nazev}</span>
                <span className="whitespace-nowrap text-[21px] font-extrabold text-noc">od {kc(u.ceny[j]!)}</span>
              </li>
            ))}
          </ul>
          <p className="stitek mt-3">Měsíčně bez DPH. {STITEK_CENY}</p>
        </aside>
      </div>

      <section aria-labelledby="co-udelate" className="mt-20">
        <h2 id="co-udelate">Co v úrovni {u.nazev} uděláte</h2>
        <ul className="mt-6 max-w-[46em] list-disc space-y-3 pl-6 marker:text-akcent-tmavy">
          {u.coUdelate.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="obrazovky-admin" className="na-tmave mt-20 rounded-3xl bg-noc px-7 py-10 md:px-12 md:py-14">
        <h2 id="obrazovky-admin">Jak vypadá administrace</h2>
        <p className="mt-3 max-w-[40em]">Na těchto třech obrazovkách je úroveň {u.nazev} nejlépe vidět.{admin ? ' V ukázce si je proklikáte bez přihlášení.' : ''}</p>
        <Image
          src="/produkt/administrace.webp"
          alt="Přehled administrace obce: platné krizové hlášení, seznam věcí k vyřízení a počty dokumentů, závad a rezervací."
          width={1600}
          height={1075}
          sizes="(min-width: 1080px) 1000px, 100vw"
          className="mt-7 h-auto w-full rounded-lg"
        />
        <dl className="mt-7 border-t border-white/40">
          {u.obrazovky.map((o) => (
            <div key={o.nazev} className="grid gap-x-8 gap-y-1 border-b border-white/40 py-4 md:grid-cols-[240px_1fr]">
              <dt className="text-[20px] font-extrabold">{o.nazev}</dt>
              <dd>{o.popis}</dd>
            </div>
          ))}
        </dl>
        {admin ? (
          <p className="mt-8">
            <a href={admin} className="tlacitko" rel="noopener noreferrer">
              Otevřít ukázku administrace
            </a>
          </p>
        ) : null}
      </section>

      <section aria-labelledby="vsechny-urovne" className="mt-20">
        <h2 id="vsechny-urovne">Co platí ve všech úrovních</h2>
        <ul className="mt-6 grid gap-x-14 gap-y-3 md:grid-cols-2">
          {[
            'Úřední deska s archivem a záznamem o vyvěšení, který nejde smazat.',
            'Povinně zveřejňované informace, prohlášení o přístupnosti a GDPR.',
            'Kontrola přístupnosti před publikací, která chybu nepustí na web.',
            'Hlídání lhůt: rozpočet, závěrečný účet, sejmutí z desky.',
            'Aplikace pro občany s oznámeními a krizovými hlášeními.',
            'Přechod na vyšší úroveň kdykoli, obsah se zachová.',
          ].map((t) => (
            <li key={t} className="border-b border-linka pb-3">
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* Rozdíly oproti vyšší úrovni */}
      {vyssi ? (
        <section aria-labelledby="rozdily-urovni" className="mt-20">
          <h2 id="rozdily-urovni">Co přidá úroveň {vyssi.nazev}</h2>

          <div
            className="karta mt-6 overflow-x-auto p-3 md:p-5"
            role="region"
            aria-label={`Rozdíly úrovní ${u.nazev} a ${vyssi.nazev}, posuňte do strany`}
            tabIndex={0}
          >
            <table className="w-full min-w-[560px] border-collapse text-left">
              <caption className="sr-only">
                Rozdíly mezi úrovní {u.nazev} a {vyssi.nazev}
              </caption>
              <thead>
                <tr className="border-b-2 border-linka">
                  <th scope="col" className="pb-3 pr-4 font-bold text-noc">
                    Funkce
                  </th>
                  <th scope="col" className="pb-3 pr-4 font-bold text-noc">
                    {u.nazev}
                  </th>
                  <th scope="col" className="pb-3 pr-4 font-bold text-noc">
                    {vyssi.nazev}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-linka text-[17px]">
                {navic.map((r) => (
                  <tr key={r.funkce} className="">
                    <th scope="row" className="py-3.5 pr-4 font-normal text-text">
                      {r.funkce}
                    </th>
                    {[r.hodnoty[i]!, r.hodnoty[i + 1]!].map((h, k) => (
                      <td key={k} className="py-3.5 pr-4 font-semibold">
                        {h === true ? (
                          <span className="text-akcent-tmavy">Ano</span>
                        ) : h === false ? (
                          <span className="text-sediva">Ne</span>
                        ) : (
                          h
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6">
            <Link href={`/urovne/${vyssi.klic}`} className="font-semibold text-akcent-tmavy underline hover:no-underline">
              Podrobně o úrovni {vyssi.nazev}
            </Link>
          </div>
        </section>
      ) : null}

      {/* Navigace mezi úrovněmi */}
      <nav aria-label="Ostatní úrovně" className="mt-16 flex flex-wrap justify-between gap-4 border-t border-linka pt-6">
        {nizsi ? (
          <Link href={`/urovne/${nizsi.klic}`} className="tlacitko-obrys !min-h-11">
            Nižší úroveň: {nizsi.nazev}
          </Link>
        ) : (
          <span />
        )}
        <Link href="/urovne" className="tlacitko-obrys !min-h-11">
          Porovnat všechny 3 úrovně
        </Link>
      </nav>

      <VyzvaSekce
        nadpis={`Zaujala vás úroveň ${u.nazev}?`}
        perex="Napište jméno a velikost obce. Pošleme písemnou nabídku s touto úrovní editoru."
      />
    </div>
  )
}
