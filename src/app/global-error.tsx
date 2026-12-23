'use client'
import '@fontsource-variable/overpass'
import './globals.css'
import { OznameniChyby } from '@/komponenty/OznameniChyby'

/** Chyba v základním rozvržení: stránka se musí obejít bez záhlaví a patičky. */
export default function CelkovaChyba({ error }: { error: Error & { digest?: string } }) {
  return (
    <html lang="cs">
      <body className="bg-plocha">
        <title>Stránka se nenačetla – CodeKom</title>
        <main>
          <OznameniChyby kod={error.digest} znovu={() => window.location.reload()} sam />
        </main>
      </body>
    </html>
  )
}
