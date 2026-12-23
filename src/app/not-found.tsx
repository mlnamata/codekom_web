import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { HledanaStranka } from '@/komponenty/HledanaStranka'

export const metadata: Metadata = {
  title: 'Stránka nenalezena – CodeKom',
  robots: { index: false },
}

const SMERY: [string, string][] = [
  ['/ukazky', 'Šablony webů'],
  ['/cenik', 'Ceník'],
  ['/co-umime', 'Co umíme'],
  ['/kontakt', 'Kontakt'],
]

/**
 * Stránka 404: silnice z úvodu, značka „konec obce“ s přeškrtnutým názvem a rozcestník.
 * Značka je jen obrázek, co se stalo, říká nadpis.
 */
export default function NenalezenaStranka() {
  return (
    <div className="konec">
      <div className="konec-krajina" aria-hidden="true">
        <Image src="/fotky/uvod-cesta.webp" alt="" fill priority sizes="100vw" className="object-cover object-[50%_72%]" />
      </div>
      <div className="obal konec-mrizka">
        <div className="konec-znacka" aria-hidden="true">
          <div className="znacka-obce">
            <span>Neznámá Lhota</span>
            <svg viewBox="0 0 400 130" preserveAspectRatio="none">
              <line x1="14" y1="118" x2="386" y2="12" pathLength="1" />
            </svg>
          </div>
        </div>
        <div className="konec-text">
          <h1 className="text-[36px] md:text-[52px]">Tuhle stránku jsme nenašli</h1>
          <HledanaStranka />
        </div>
        <nav aria-label="Rozcestník" className="rozcestnik">
          <ul>
            {SMERY.map(([href, text]) => (
              <li key={href}>
                <Link href={href}>{text}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
