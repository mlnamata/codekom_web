'use client'
import Image from 'next/image'
import { useState } from 'react'

interface Paleta {
  index: number
  nazev: string
  barvy: { nazev: string; hodnota: string }[]
  snimek: string
}

/** Přepínač 3 barevných variant: mění snímek, odkaz do živé ukázky a barvu celého pásu na tmavou plochu zvolené palety. */
export function PrepinacPalet({
  nazev,
  palety,
  odkazyDema,
  aplikace,
  mobil,
}: {
  nazev: string
  palety: Paleta[]
  odkazyDema: (string | null)[]
  aplikace: string | null
  mobil: string
}) {
  const [vybrana, setVybrana] = useState(0)
  const p = palety[vybrana] ?? palety[0]!
  const demo = odkazyDema[vybrana] ?? null

  return (
    <div className="ukazka-pas" style={{ backgroundColor: p.barvy[5]!.hodnota }}>
      <div className="obal">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Barevná varianta" className="flex flex-wrap gap-2.5">
            {palety.map((x) => (
              <button key={x.index} type="button" aria-pressed={x.index === vybrana} onClick={() => setVybrana(x.index)} className="ukazka-paleta">
                <span className="flex" aria-hidden="true">
                  {[3, 4, 5].map((i) => (
                    <span key={i} className="h-6 w-4 first:rounded-l-sm last:rounded-r-sm" style={{ background: x.barvy[i]!.hodnota }} />
                  ))}
                </span>
                {x.nazev}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {demo ? (
              <a href={demo} className="tlacitko" rel="noopener noreferrer">
                Prohlédnout živou ukázku
              </a>
            ) : null}
            {aplikace ? (
              <a href={aplikace} className="tlacitko-obrys !bg-white hover:!bg-smalt" rel="noopener noreferrer">
                Vyzkoušet aplikaci
              </a>
            ) : null}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Zobrazená varianta {p.nazev}
        </p>

        <div className="ukazka-snimky">
          <Image
            src={p.snimek}
            alt={`Úvodní stránka šablony ${nazev} pro obec Javoří Lhota, paleta ${p.nazev}.`}
            width={1280}
            height={900}
            sizes="(min-width: 1280px) 1060px, 100vw"
            priority
            className="ukazka-web"
          />
          <div className="telefon">
            <Image src={mobil} alt={`Úvodní stránka šablony ${nazev} na telefonu, paleta ${palety[0]!.nazev}.`} width={375} height={800} sizes="280px" />
          </div>
        </div>
      </div>
      <div className="bg-white">
        <ul className="obal flex flex-wrap gap-x-7 gap-y-2 py-5 text-[16px]" aria-label={`Barvy palety ${p.nazev}`}>
          {p.barvy.map((b) => (
            <li key={b.nazev} className="inline-flex items-center gap-2.5">
              <span className="h-7 w-10 rounded-sm border border-black/20" style={{ background: b.hodnota }} aria-hidden="true" />
              <span>{b.nazev}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
