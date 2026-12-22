'use client'
import { useState, type ReactNode } from 'react'

/**
 * Ukázka portálu obce pro občana (smyšlená Javoří Lhota). Každá záložka opravdu funguje:
 * poplatek jde „zaplatit“, závada nahlásit, nářadí rezervovat. Nic se neodesílá ani neukládá.
 */
const ZALOZKY = [
  { klic: 'deska', nazev: 'Úřední deska' },
  { klic: 'poplatky', nazev: 'Poplatky' },
  { klic: 'zavady', nazev: 'Hlášení závad' },
  { klic: 'pujcovna', nazev: 'Půjčovna nářadí' },
  { klic: 'kalendar', nazev: 'Kalendář akcí' },
  { klic: 'cidla', nazev: 'Čidla v obci' },
] as const
type Klic = (typeof ZALOZKY)[number]['klic']

const DESKA = [
  { nazev: 'Záměr směny obecního pozemku parc. č. 182/4', druh: 'Záměr', od: '2. 11.', do: '18. 11.' },
  { nazev: 'Obecně závazná vyhláška o místních poplatcích', druh: 'Vyhláška', od: '2. 11.', do: '17. 11.' },
  { nazev: 'Návrh rozpočtu obce na rok 2027', druh: 'Rozpočet', od: '9. 11.', do: '27. 11.' },
  { nazev: 'Opatření obecné povahy, přechodná úprava provozu', druh: 'Doprava', od: '4. 11.', do: '21. 11.' },
  { nazev: 'Pozvánka na 18. zasedání zastupitelstva', druh: 'Zasedání', od: '16. 11.', do: '28. 11.' },
]

const POPLATKY = [
  { klic: 'odpad', nazev: 'Svoz odpadu 2026', castka: '850 Kč', vs: '13410042' },
  { klic: 'pes', nazev: 'Poplatek ze psů, 1 pes', castka: '200 Kč', vs: '13420042' },
]

type Zavada = { nazev: string; stav: string; misto: string }
const ZAVADY: Zavada[] = [
  { nazev: 'Nesvítící lampa č. 14', stav: 'Nové', misto: 'Křižovatka v Nových domcích' },
  { nazev: 'Výtluk na krajnici', stav: 'V řešení', misto: 'Nájezd k rybníku' },
  { nazev: 'Zlomená větev na chodníku', stav: 'Vyřešeno', misto: 'Alej ke hřbitovu' },
]

const NARADI = [
  { klic: 'vozik', nazev: 'Přívěsný vozík', popis: 'Nosnost 750 kg, sklopný', cena: '250 Kč za den' },
  { klic: 'stipacka', nazev: 'Štípačka na dřevo', popis: 'Hydraulická, 10 tun', cena: '350 Kč za den' },
]

const AKCE = [
  ['25. 11.', 'Rozsvícení vánočního stromu', 'Náves u kapličky'],
  ['28. 11.', '18. zasedání zastupitelstva', 'Zasedací místnost'],
  ['5. 12.', 'Mikulášská nadílka pro děti', 'Kulturní dům'],
  ['12. 12.', 'Svoz nebezpečného a velkého odpadu', 'Sběrný dvůr'],
]

const CIDLA = [
  ['Hladina potoka u mostku', 'Normální stav'],
  ['Volná místa na parkovišti u nádraží', '12 z 50'],
  ['Kontejner na plast na návsi', 'Zaplněný ze 80 procent'],
  ['Teplota v obecním sále', '19 °C, topí se na sobotní akci'],
]

const tlacitko = 'tlacitko !min-h-11'
const pole = 'mt-1 block min-h-12 w-full rounded-xl border-2 border-[#8792a1] bg-white px-3'

function Tabulka({ popis, hlava, radky }: { popis: string; hlava: string[]; radky: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto" role="region" aria-label={popis} tabIndex={0}>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b-2 border-noc">
            {hlava.map((h) => (
              <th key={h} scope="col" className="py-2 pr-4 font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {radky.map((r, i) => (
            <tr key={i} className="border-b border-linka align-top">
              {r.map((b, j) => (
                <td key={j} className="py-3 pr-4 first:w-3/5">
                  {b}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function PortalObceDashboard() {
  const [zalozka, setZalozka] = useState<Klic>('deska')
  const [hledat, setHledat] = useState('')
  const [poplatek, setPoplatek] = useState<string | null>(null)
  const [zavady, setZavady] = useState(ZAVADY)
  const [novaZavada, setNovaZavada] = useState('')
  const [zpravaZavady, setZpravaZavady] = useState('')
  const [rezervace, setRezervace] = useState<string[]>([])

  const nalezene = DESKA.filter((d) => `${d.nazev} ${d.druh}`.toLocaleLowerCase('cs-CZ').includes(hledat.trim().toLocaleLowerCase('cs-CZ')))
  const vybrany = POPLATKY.find((p) => p.klic === poplatek)

  const nahlas = () => {
    const nazev = novaZavada.trim()
    if (!nazev) {
      setZpravaZavady('Napište, co se rozbilo a kde.')
      return
    }
    setZavady((z) => [{ nazev, stav: 'Nové', misto: 'Ukázkové hlášení' }, ...z])
    setNovaZavada('')
    setZpravaZavady('Závada je v seznamu se stavem Nové. V ostrém provozu by občan dostal číslo a sledoval řešení.')
  }

  const obsah: Record<Klic, ReactNode> = {
    deska: (
      <>
        <label className="block max-w-[420px] font-bold">
          Hledat na desce
          <input type="search" value={hledat} onChange={(e) => setHledat(e.target.value)} className={`${pole} font-normal`} />
        </label>
        <div className="mt-5" aria-live="polite">
          {nalezene.length ? (
            <Tabulka popis="Vyvěšené dokumenty" hlava={['Dokument', 'Vyvěšeno', 'Sejme se']} radky={nalezene.map((d) => [<span key="n" className="font-semibold">{d.nazev}</span>, d.od, d.do])} />
          ) : (
            <p>Na desce nic takového nevisí. Zkuste jiné slovo.</p>
          )}
        </div>
      </>
    ),
    poplatky: (
      <>
        <ul>
          {POPLATKY.map((p) => (
            <li key={p.klic} className="flex flex-wrap items-center justify-between gap-3 border-b border-linka py-3">
              <span>
                <span className="font-semibold">{p.nazev}</span>, {p.castka}
              </span>
              <button type="button" className={tlacitko} aria-expanded={poplatek === p.klic} onClick={() => setPoplatek(poplatek === p.klic ? null : p.klic)}>
                Zaplatit<span className="sr-only">: {p.nazev}</span>
              </button>
            </li>
          ))}
        </ul>
        <div aria-live="polite">
          {vybrany ? (
            <div className="mt-5 rounded-2xl bg-plocha p-5">
              <p className="font-bold">Platba převodem: {vybrany.nazev}</p>
              <p className="mt-1">
                Částka {vybrany.castka}, variabilní symbol {vybrany.vs}. V aplikaci banky občan jen načte QR kód.
              </p>
            </div>
          ) : null}
        </div>
        <p className="mt-5">Peníze jdou přímo na účet obce, CodeKom je nikdy nedrží.</p>
      </>
    ),
    zavady: (
      <>
        <label className="block font-bold">
          Co se rozbilo a kde
          <input type="text" value={novaZavada} maxLength={90} autoComplete="off" onChange={(e) => setNovaZavada(e.target.value)} className={`${pole} font-normal`} />
        </label>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <button type="button" className={tlacitko} onClick={nahlas}>
            Nahlásit závadu
          </button>
          <p role="status">{zpravaZavady}</p>
        </div>
        <div className="mt-6">
          <Tabulka popis="Nahlášené závady" hlava={['Závada', 'Místo', 'Stav']} radky={zavady.map((z) => [<span key="n" className="font-semibold">{z.nazev}</span>, z.misto, z.stav])} />
        </div>
      </>
    ),
    pujcovna: (
      <ul>
        {NARADI.map((n) => {
          const zamluveno = rezervace.includes(n.klic)
          return (
            <li key={n.klic} className="flex flex-wrap items-center justify-between gap-3 border-b border-linka py-4">
              <span>
                <span className="block font-semibold">{n.nazev}</span>
                {n.popis}, {n.cena}
              </span>
              <button type="button" aria-pressed={zamluveno} className={zamluveno ? 'tlacitko-obrys !min-h-11' : tlacitko} onClick={() => setRezervace((r) => (zamluveno ? r.filter((x) => x !== n.klic) : [...r, n.klic]))}>
                {zamluveno ? 'Zrušit rezervaci' : 'Rezervovat na sobotu'}
                <span className="sr-only">: {n.nazev}</span>
              </button>
            </li>
          )
        })}
      </ul>
    ),
    kalendar: <Tabulka popis="Akce v obci" hlava={['Kdy', 'Akce', 'Kde']} radky={AKCE.map(([kdy, co, kde]) => [kdy, <span key="n" className="font-semibold">{co}</span>, kde])} />,
    cidla: <Tabulka popis="Údaje z čidel" hlava={['Čidlo', 'Stav']} radky={CIDLA.map(([c, s]) => [<span key="n" className="font-semibold">{c}</span>, s])} />,
  }

  return (
    <div className="mt-7 overflow-hidden rounded-3xl border-2 border-noc">
      <p className="na-tmave bg-noc px-5 py-4 text-[20px] font-extrabold md:px-7">Portál obce Javoří Lhota</p>
      <div className="md:grid md:grid-cols-[210px_1fr]">
        <div role="group" aria-label="Části portálu" className="flex flex-wrap gap-1 border-b border-linka bg-plocha p-3 md:flex-col md:border-b-0 md:border-r">
          {ZALOZKY.map((z) => (
            <button
              key={z.klic}
              type="button"
              aria-pressed={zalozka === z.klic}
              onClick={() => setZalozka(z.klic)}
              className={`min-h-11 cursor-pointer rounded-xl px-3 pt-0.5 text-left font-semibold ${zalozka === z.klic ? 'bg-smalt text-white' : 'hover:bg-white'}`}
            >
              {z.nazev}
            </button>
          ))}
        </div>
        <div className="min-h-[400px] min-w-0 p-5 md:p-7">
          <h3 className="mb-4 text-[24px]">{ZALOZKY.find((z) => z.klic === zalozka)?.nazev}</h3>
          {obsah[zalozka]}
        </div>
      </div>
    </div>
  )
}
