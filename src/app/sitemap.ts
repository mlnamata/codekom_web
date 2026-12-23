import type { MetadataRoute } from 'next'
import { vsechnyStranky } from '@/lib/obsah'
import { sablonyGalerie } from '@/lib/sablony'
import { UROVNE } from '@/lib/urovne'
import { adresaWebu } from '@/lib/web'

const SITE = adresaWebu()

export default function sitemap(): MetadataRoute.Sitemap {
  const adresy = [
    ...vsechnyStranky().map((s) => s.adresa).filter((a) => !a.includes('#') && !a.startsWith('/interni')),
    '/urovne',
    ...UROVNE.map((u) => `/urovne/${u.klic}`),
    ...sablonyGalerie().map((s) => `/ukazky/${s.klic}`),
  ]
  return adresy.map((a) => ({ url: `${SITE}${a === '/' ? '' : a}` }))
}
