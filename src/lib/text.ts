export const velkymPismenem = (t: string) => t.charAt(0).toLocaleUpperCase('cs-CZ') + t.slice(1)

/** Velikost souboru česky: do 1 MB v kB, nad 1 MB v MB s jedním desetinným místem. */
export const velikostSouboru = (kb: number) =>
  kb < 1000 ? `${kb} kB` : `${(kb / 1024).toLocaleString('cs-CZ', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} MB`
