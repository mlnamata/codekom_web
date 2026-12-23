/** Co návštěvník nejspíš hledal, když zadal adresu, která neexistuje. Čisté funkce pro stránku 404. */
export interface Cil {
  href: string
  text: string
  /** Slova, kterými lidé tuhle stránku v adrese tipují, bez diakritiky. */
  slova: string[]
}

export const CILE: Cil[] = [
  { href: '/cenik', text: 'Ceník a kalkulačka', slova: ['cenik', 'cena', 'ceny', 'kalkulacka', 'cenova-nabidka', 'nabidka', 'poptavka', 'pricing'] },
  { href: '/ukazky', text: 'Šablony webů', slova: ['ukazky', 'ukazka', 'sablony', 'sablona', 'galerie', 'demo', 'templates'] },
  { href: '/urovne', text: 'Úrovně editoru', slova: ['urovne', 'uroven', 'editor', 'administrace', 'zaklad', 'pokrocily', 'advance'] },
  { href: '/co-umime', text: 'Co umíme', slova: ['co-umime', 'sluzby', 'funkce', 'moduly', 'aplikace', 'uredni-deska', 'produkt'] },
  { href: '/ke-stazeni', text: 'Ke stažení', slova: ['ke-stazeni', 'smlouva', 'smlouvy', 'dokumenty', 'usneseni', 'pdf', 'faq', 'caste-otazky'] },
  { href: '/prirucky', text: 'Příručky', slova: ['prirucky', 'prirucka', 'navod', 'navody', 'manual', 'manualy', 'napoveda', 'pomoc'] },
  { href: '/prechod', text: 'Přechod na CodeKom', slova: ['prechod', 'migrace', 'prevod'] },
  { href: '/katalog', text: 'Katalog zařízení', slova: ['katalog', 'zarizeni', 'cidla', 'zamky', 'topeni', 'chytre-budovy'] },
  { href: '/dotace', text: 'Dotace', slova: ['dotace', 'granty'] },
  { href: '/bezpecnost-a-pravo', text: 'Bezpečnost a právo', slova: ['bezpecnost-a-pravo', 'bezpecnost', 'pravo', 'legislativa'] },
  { href: '/zasady-osobnich-udaju', text: 'Osobní údaje', slova: ['zasady-osobnich-udaju', 'gdpr', 'osobni-udaje', 'ochrana-osobnich-udaju', 'soukromi'] },
  { href: '/pristupnost', text: 'Prohlášení o přístupnosti', slova: ['pristupnost', 'prohlaseni-o-pristupnosti'] },
  { href: '/o-nas', text: 'O nás', slova: ['o-nas', 'firma', 'tym', 'reference', 'about'] },
  { href: '/kontakt', text: 'Kontakt', slova: ['kontakt', 'kontakty', 'telefon', 'email', 'napiste-nam', 'contact'] },
]

/** Malá písmena bez diakritiky, mezery a podtržítka jako pomlčky. */
const zjednodus = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\.(html?|php|aspx?)$/, '')
    .replace(/[\s_]+/g, '-')

/** Kolik písmen je potřeba přidat, ubrat nebo změnit, aby z `a` vzniklo `b`. */
export function vzdalenost(a: string, b: string): number {
  let radek = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const novy = [i]
    for (let j = 1; j <= b.length; j++) novy.push(Math.min(radek[j]! + 1, novy[j - 1]! + 1, radek[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1)))
    radek = novy
  }
  return radek[b.length]!
}

/** Nejbližší stránka k zadané adrese, nebo null, když se nic nepodobá. */
export function najdiCil(cesta: string): Cil | null {
  let dekodovana = cesta
  try {
    dekodovana = decodeURIComponent(cesta)
  } catch {
    // Poškozené kódování v adrese: porovná se tak, jak je.
  }
  const useky = dekodovana.split('/').map(zjednodus).filter((u) => u.length > 1 && u.length < 60)
  let nejlepsi: { cil: Cil; skore: number } | null = null
  for (const usek of useky) {
    for (const cil of CILE) {
      for (const slovo of cil.slova) {
        const skore = usek === slovo ? 0 : vzdalenost(usek, slovo) / Math.max(usek.length, slovo.length)
        if (skore <= 0.34 && (!nejlepsi || skore < nejlepsi.skore)) nejlepsi = { cil, skore }
      }
    }
  }
  return nejlepsi?.cil ?? null
}
