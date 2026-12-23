import type { MetadataRoute } from 'next'
import { adresaWebu } from '@/lib/web'

const SITE = adresaWebu()

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE}/sitemap.xml` }
}
