import soubory from '@/data/prirucky.json'
import { casti, kotva, nactiStranku } from './obsah'

/** Příručky v pořadí, jak je obec potřebuje. Texty jsou v obsah/prezentace/prirucka-<klic>.md, PDF dělá scripts/pdf.mjs. */
export const PRIRUCKY = ['starosta', 'redaktor', 'tahak'] as const
export type KlicPrirucky = (typeof PRIRUCKY)[number]

export interface Kapitola {
  nadpis: string
  kotva: string
  /** Pro koho nebo od které úrovně kapitola platí. */
  plati: string | null
  obrazek: { src: string; alt: string } | null
  telo: string
}

export interface Prirucka {
  klic: KlicPrirucky
  nadpis: string
  title: string
  description: string
  uvod: string
  kapitoly: Kapitola[]
  pdf: { soubor: string; stran: number; velikostKb: number }
}

export const pocetStran = (n: number) => (n === 1 ? '1 strana' : n < 5 ? `${n} strany` : `${n} stran`)

export function rozeberKapitolu(nadpis: string, telo: string): Kapitola {
  const plati = /^Platí pro: (.+)$/m.exec(telo)
  const obrazek = /^!\[([^\]]*)\]\(([^)]+)\)$/m.exec(telo)
  return {
    nadpis,
    kotva: kotva(nadpis),
    plati: plati?.[1] ?? null,
    obrazek: obrazek ? { alt: obrazek[1]!, src: obrazek[2]! } : null,
    telo: telo.replace(plati?.[0] ?? '', '').replace(obrazek?.[0] ?? '', '').trim(),
  }
}

export function nactiPrirucku(klic: KlicPrirucky): Prirucka {
  const s = nactiStranku(`prirucka-${klic}`)
  const { uvod, casti: c } = casti(s.telo)
  const pdf = soubory.find((f) => f.klic === klic)
  if (!pdf) throw new Error(`Chybí PDF příručky ${klic}, spusťte pnpm pdf`)
  return {
    klic,
    nadpis: /^# (.+)$/m.exec(uvod)?.[1] ?? s.title,
    title: s.title,
    description: s.description,
    uvod: uvod.replace(/^# .+$/m, '').trim(),
    kapitoly: c.map((x) => rozeberKapitolu(x.nadpis, x.telo)),
    pdf,
  }
}
