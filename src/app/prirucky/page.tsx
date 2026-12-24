import type { Metadata } from 'next'
import Link from 'next/link'
import { StrankaHero } from '@/komponenty/StrankaHero'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import { nactiStranku } from '@/lib/obsah'
import { PRIRUCKY, nactiPrirucku, pocetStran } from '@/lib/prirucky'
import { velikostSouboru } from '@/lib/text'

const stranka = nactiStranku('prirucky')

export const metadata: Metadata = {
  title: stranka.title,
  description: stranka.description,
  alternates: { canonical: '/prirucky' },
}

/** Přehled příruček: tři desky jako tři druhy obecních cedulí. */
export default function Prirucky() {
  const uvod = stranka.telo.replace(/^# .+$/m, '').trim()
  return (
    <>
      <StrankaHero nadpis="Příručky" popis={uvod} />
      <div className="pas pas-nebe">
      <ul className="police obal">
        {PRIRUCKY.map(nactiPrirucku).map((p) => (
          <li key={p.klic}>
            <Link href={`/prirucky/${p.klic}`} className={`desky desky-${p.klic}`}>
              <h2>{p.nadpis}</h2>
              <span className="desky-stran">{pocetStran(p.pdf.stran)} A4</span>
            </Link>
            <p className="mt-10">{p.description}</p>
            <p className="mt-2">
              <a href={`/ke-stazeni/${p.pdf.soubor}`} className="odkaz font-semibold text-akcent-tmavy" download>
                Stáhnout PDF, {velikostSouboru(p.pdf.velikostKb)}<span className="sr-only">: {p.nadpis}</span>
              </a>
            </p>
          </li>
        ))}
      </ul>
      </div>
      <VyzvaSekce />
    </>
  )
}
