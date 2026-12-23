/**
 * Veřejná adresa firemního webu bez koncového lomítka: canonical, sitemap, robots, JSON-LD a prohlášení o přístupnosti.
 * 1. NEXT_PUBLIC_SITE_URL, když ji někdo nastaví ve Vercelu nebo v .env.
 * 2. Adresa, na které projekt ve Vercelu opravdu běží (VERCEL_PROJECT_PRODUCTION_URL, doplňuje ji Vercel).
 * 3. Plánovaná adresa.
 */
export const PLANOVANA_ADRESA = 'https://codekomweb.vercel.app'

export function adresaWebu(): string {
  const nastavena = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (nastavena) return nastavena.replace(/\/+$/, '')
  const zVercelu = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (zVercelu) return `https://${zVercelu.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`
  return PLANOVANA_ADRESA
}
