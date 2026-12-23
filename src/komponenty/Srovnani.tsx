import type { CSSProperties } from 'react'
import type { Hodnota } from '@/lib/urovne'

export interface SkupinaSrovnani {
  nazev?: string
  radky: { funkce: string; hodnoty: Hodnota[] }[]
}

function Bunka({ h }: { h: Hodnota }) {
  if (h === true) return <span className="font-bold text-akcent-tmavy">Ano</span>
  if (h === false) return <span className="text-sediva">Ne</span>
  return <>{h}</>
}

/**
 * Porovnání funkcí úrovní. Na počítači běžná tabulka se záhlavím, které drží při posunu.
 * Na telefonu je název funkce nad hodnotami, nic se neposouvá do strany. Role jsou uvedené,
 * protože změna `display` v CSS by tabulku čtečkám zrušila.
 */
export function Srovnani({ popis, sloupce, skupiny, prvni = 'Funkce' }: { popis: string; sloupce: string[]; skupiny: SkupinaSrovnani[]; prvni?: string }) {
  return (
    <table role="table" className="srovnani" style={{ '--sloupcu': sloupce.length } as CSSProperties}>
      <caption className="sr-only">{popis}</caption>
      <thead role="rowgroup">
        <tr role="row">
          <th role="columnheader" scope="col" className="srovnani-funkce">
            {prvni}
          </th>
          {sloupce.map((s) => (
            <th key={s} role="columnheader" scope="col">
              {s}
            </th>
          ))}
        </tr>
      </thead>
      {skupiny.map((sk, i) => (
        <tbody key={sk.nazev ?? i} role="rowgroup">
          {sk.nazev ? (
            <tr role="row" className="srovnani-oblast">
              <th role="rowheader" scope="rowgroup" colSpan={sloupce.length + 1}>
                {sk.nazev}
              </th>
            </tr>
          ) : null}
          {sk.radky.map((r) => (
            <tr key={r.funkce} role="row">
              <th role="rowheader" scope="row" className="srovnani-funkce">
                {r.funkce}
              </th>
              {r.hodnoty.map((h, j) => (
                <td key={j} role="cell">
                  <Bunka h={h} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  )
}
