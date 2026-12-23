'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * Prosklená vývěska obce: posuvníkem se mění den a dokumenty se samy vyvěsí a sejmou.
 * Ukazuje to, co dělá úřední deska CodeKom: po uplynutí lhůty dokument sundá a záznam uchová.
 * Data jsou ukázková, obec Javoří Lhota je smyšlená.
 */
const MESIC = 'listopadu 2026'
const DNU = 30
/** Den, na který se vývěska po načtení posune (jediná samovolná animace na webu, trvá 3 sekundy). */
const START = 14
const CIL = 20

interface Dokument {
  nazev: string
  od: number
  do: number
}

export const DOKUMENTY: Dokument[] = [
  { nazev: 'Záměr pronájmu obecního pozemku parc. č. 182/4', od: 2, do: 18 },
  { nazev: 'Návrh rozpočtu obce na rok 2027', od: 9, do: 27 },
  { nazev: 'Opatření obecné povahy: přechodná úprava provozu', od: 4, do: 21 },
  { nazev: 'Pozvánka na 18. zasedání zastupitelstva', od: 16, do: 28 },
]

const denVTydnu = (den: number) => new Date(2026, 10, den).toLocaleDateString('cs-CZ', { weekday: 'long' })
const stav = (d: Dokument, den: number) => (den < d.od ? 'ceka' : den > d.do ? 'sejmuto' : 'visi')

export function Vyveska() {
  const [den, setDen] = useState(CIL)
  const casovac = useRef<ReturnType<typeof setInterval> | null>(null)
  const zastav = () => {
    if (casovac.current) clearInterval(casovac.current)
    casovac.current = null
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let d = START
    casovac.current = setInterval(() => {
      setDen(d)
      if (d >= CIL) zastav()
      d += 1
    }, 450)
    return zastav
  }, [])

  const sejmute = DOKUMENTY.filter((d) => stav(d, den) === 'sejmuto')

  return (
    <div className="vyveska">
      <div className="vyveska-ram">
        <p className="vyveska-stit">Úřední deska obce Javoří Lhota</p>
        <div className="vyveska-plocha">
          <ul className="grid grid-cols-2 gap-3 md:gap-4">
            {DOKUMENTY.map((d, i) => {
              const s = stav(d, den)
              const zbyva = d.do - den
              return (
                <li key={d.nazev} className="list-misto">
                  {s === 'visi' ? null : <p className="list-stopa">{s === 'ceka' ? `Vyvěsí se ${d.od}.\u00a011.` : `Sejmuto po ${d.do}.\u00a011.`}</p>}
                  <div className={`list list-${i} ${s === 'visi' ? '' : `list-${s}`}`} aria-hidden={s !== 'visi'}>
                    <span className="list-pripinacek" aria-hidden="true" />
                    <p className="list-nazev">{d.nazev}</p>
                    <p className="list-datum">
                      Vyvěšeno {d.od}. 11.
                      <br />
                      Sejme se {d.do}. 11.
                    </p>
                    <p className={`list-zbyva ${zbyva <= 1 ? 'text-razitko' : ''}`}>{zbyva === 0 ? 'poslední den' : zbyva === 1 ? 'zbývá 1 den' : zbyva < 5 ? `zbývají ${zbyva} dny` : `zbývá ${zbyva} dní`}</p>
                  </div>
                </li>
              )
            })}
          </ul>
          <span className="vyveska-odlesk" aria-hidden="true" />
        </div>
      </div>

      <div className="vyveska-ovladani">
        <label htmlFor="den-desky" className="block font-bold">
          Posuňte den: {denVTydnu(den)} {den}. {MESIC}
        </label>
        <input
          id="den-desky"
          type="range"
          min={1}
          max={DNU}
          value={den}
          aria-valuetext={`${den}. ${MESIC}`}
          onChange={(e) => {
            zastav()
            setDen(Number(e.target.value))
          }}
          className="mt-1 block h-11 w-full cursor-pointer accent-smalt"
        />
        <p className="min-h-[3.1em] text-[16px]">
          {sejmute.length ? (
            <>
              <strong>V archivu se záznamem o vyvěšení:</strong> {sejmute.map((d) => `${d.nazev.split(':')[0]} (sejmuto po ${d.do}. 11.)`).join(', ')}
            </>
          ) : (
            'Po uplynutí lhůty se dokument sundá sám a záznam o vyvěšení zůstane v archivu.'
          )}
        </p>
      </div>
    </div>
  )
}
