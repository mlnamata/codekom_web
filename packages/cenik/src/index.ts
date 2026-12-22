/**
 * Orientační ceny CodeKom „od“ bez DPH, platí ke 4. 11. 2026
 * (docs/navrh-platformy/04-admin-editor.md). Jediné místo s cenami: čte je správa
 * předplatného v codecom i ceník a kalkulačka v codekom_web.
 */
export type KlicUrovne = 'zaklad' | 'pokrocily' | 'advance'
/** Pořadí velikostí: do 500, 500 až 2 000, 2 000 až 10 000 obyvatel. */
export type Velikost = 0 | 1 | 2
export type CenyPodleVelikosti = [number, number, number]

export const VELIKOSTI = [
  { klic: 'do500', nazev: 'do 500 obyvatel' },
  { klic: '500-2000', nazev: '500–2 000 obyvatel' },
  { klic: '2000-10000', nazev: '2 000–10 000 obyvatel' },
] as const

export const NAZVY_UROVNI: Record<KlicUrovne, string> = { zaklad: 'Základ', pokrocily: 'Pokročilý', advance: 'Advance' }

/** Měsíčně za web obce podle úrovně editoru. */
export const CENY_WEBU: Record<KlicUrovne, CenyPodleVelikosti> = {
  zaklad: [590, 990, 1690],
  pokrocily: [890, 1490, 2490],
  advance: [1490, 2290, 3790],
}

/** Měsíčně za modul Digitální úřad. */
export const CENA_URADU: CenyPodleVelikosti = [600, 1000, 2000]
/** Měsíčně za jednu budovu v modulu Chytré budovy. */
export const CENA_BUDOVY = 390

/** Jednorázově za zavedení, nastavení šablony a základní migraci. */
export const POPLATEK_NASAZENI: Record<KlicUrovne, number> = { zaklad: 4900, pokrocily: 8900, advance: 14900 }

/** Hodinová sazba specialisty pro zakázkové úpravy a konzultace. */
export const HODINOVKA_EXPERTA = 750

export const velikost = (obyvatel: number): Velikost => (obyvatel <= 500 ? 0 : obyvatel <= 2000 ? 1 : 2)
