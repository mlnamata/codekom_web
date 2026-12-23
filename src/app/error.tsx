'use client'
import { OznameniChyby } from '@/komponenty/OznameniChyby'

/** Chyba při vykreslení stránky, záhlaví a patička zůstanou. */
export default function Chyba({ error }: { error: Error & { digest?: string } }) {
  return <OznameniChyby kod={error.digest} znovu={() => window.location.reload()} />
}
