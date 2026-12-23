'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Snimek } from '@/komponenty/Snimek'
import { DRUHY_SABLON, type KlicDruhu } from '@/lib/druhy-sablon'
import { velkymPismenem } from '@/lib/text'

export interface PolozkaGalerie {
  klic: string
  nazev: string
  proKoho: string
  snimek: string
  paleta: string
  barvy: string[]
}

const pocetSablon = (n: number) => (n === 1 ? '1 šablona' : n < 5 ? `${n} šablony` : `${n} šablon`)

/** Galerie s výběrem podle toho, komu web hlavně slouží. Výběr je v adrese (?pro=mesto), bez JavaScriptu jsou vidět všechny šablony. */
export function GalerieSablon({ sablony }: { sablony: PolozkaGalerie[] }) {
  const [druh, setDruh] = useState<KlicDruhu | null>(null)

  useEffect(() => {
    const zAdresy = DRUHY_SABLON.find((d) => d.klic === new URLSearchParams(window.location.search).get('pro'))
    // Adresu zná až prohlížeč, server vykresluje vždy celou galerii.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (zAdresy) setDruh(zAdresy.klic)
  }, [])

  const vyber = (klic: KlicDruhu | null) => {
    setDruh(klic)
    window.history.replaceState(null, '', klic ? `${window.location.pathname}?pro=${klic}` : window.location.pathname)
  }

  const sablonyDruhu = DRUHY_SABLON.find((d) => d.klic === druh)?.sablony as readonly string[] | undefined
  const vidim = sablonyDruhu ? sablony.filter((s) => sablonyDruhu.includes(s.klic)) : sablony

  return (
    <>
      <div role="group" aria-label="Komu má web hlavně sloužit" className="flex flex-wrap gap-2.5">
        {[{ klic: null, nazev: 'Všechny' }, ...DRUHY_SABLON].map((d) => (
          <button key={d.nazev} type="button" aria-pressed={druh === d.klic} onClick={() => vyber(d.klic)} className="stitek-volba">
            {d.nazev}
          </button>
        ))}
      </div>
      <p role="status" className="mt-4 text-sediva">
        {pocetSablon(vidim.length)}
      </p>
      <ul className="mt-6 grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {vidim.map((s) => (
          <li key={s.klic}>
            <Link href={`/ukazky/${s.klic}`} className="group block no-underline">
              <Snimek src={s.snimek} alt={`Úvodní stránka šablony ${s.nazev} pro obec Javoří Lhota, paleta ${s.paleta}.`} sizes="(min-width: 1080px) 500px, (min-width: 640px) 50vw, 100vw" />
              <span className="mt-3 flex items-center justify-between gap-4">
                <span className="text-[24px] font-extrabold text-cerna group-hover:underline">{s.nazev}</span>
                <span className="flex gap-1.5" aria-hidden="true">
                  {s.barvy.map((b, i) => (
                    <span key={i} className="h-5 w-8 rounded-sm" style={{ background: b }} />
                  ))}
                </span>
              </span>
              <span className="mt-0.5 block text-sediva">{velkymPismenem(s.proKoho)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
