'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { Logo } from './Logo'

export const NAVIGACE = [
  { href: '/ukazky', text: 'Šablony' },
  { href: '/urovne', text: 'Úrovně' },
  { href: '/cenik', text: 'Ceník' },
  { href: '/co-umime', text: 'Co umíme' },
  { href: '/pro-koho', text: 'Pro koho' },
  { href: '/prechod', text: 'Přechod' },
  { href: '/ke-stazeni', text: 'Ke stažení' },
]

/**
 * Světlé záhlaví, aktivní stránka má modrou linku.
 * Na telefonu rozbalovací nabídka v `<details>` fungující i bez JavaScriptu.
 */
export function Hlavicka() {
  const pathname = usePathname()
  const menu = useRef<HTMLDetailsElement>(null)

  // Po přechodu na jinou stránku se mobilní nabídka zavře (záhlaví zůstává v layoutu otevřené).
  useEffect(() => {
    if (menu.current) menu.current.open = false
  }, [pathname])

  // Escape a klepnutí mimo nabídku ji zavřou, fokus se vrátí na tlačítko Menu.
  useEffect(() => {
    const el = menu.current
    if (!el) return
    const klavesa = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && el.open) {
        el.open = false
        el.querySelector('summary')?.focus()
      }
    }
    const klik = (e: MouseEvent) => {
      if (el.open && e.target instanceof Node && !el.contains(e.target)) el.open = false
    }
    document.addEventListener('keydown', klavesa)
    document.addEventListener('click', klik)
    return () => {
      document.removeEventListener('keydown', klavesa)
      document.removeEventListener('click', klik)
    }
  }, [])

  const jeAktivni = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-linka bg-white/90 backdrop-blur-md">
      <a
        href="#obsah"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-noc"
      >
        Přeskočit na obsah
      </a>
      <div className="obal flex min-h-[72px] items-center justify-between gap-3 sm:gap-6">
        <Link href="/" className="inline-flex min-h-11 shrink-0 items-center transition-opacity hover:opacity-90" aria-label="CodeKom, úvodní stránka">
          <Logo />
        </Link>
        <nav aria-label="Hlavní" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAVIGACE.map((n) => {
              const akt = jeAktivni(n.href)
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={akt ? 'page' : undefined}
                    className={`inline-flex min-h-11 items-center whitespace-nowrap px-2.5 text-[16px] font-semibold no-underline decoration-2 underline-offset-8 hover:underline ${akt ? 'text-akcent-tmavy underline' : 'text-text'}`}
                  >
                    {n.text}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <Link href="/kontakt" className="tlacitko !min-h-11 whitespace-nowrap max-xl:!hidden">
          Napište nám
        </Link>
        <details ref={menu} className="relative xl:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-xl border-2 border-akcent-tmavy px-3 font-bold sm:px-4 text-akcent-tmavy select-none [&::-webkit-details-marker]:hidden">
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true" className="stroke-current">
              <path d="M1 1h16M1 7h16M1 13h16" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Menu</span>
          </summary>
          <nav aria-label="Hlavní" className="absolute right-0 top-14 z-50 w-68 rounded-2xl border border-linka bg-white p-3 shadow-lg">
            <ul className="flex flex-col gap-1">
              {NAVIGACE.map((n) => {
                const akt = jeAktivni(n.href)
                return (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      aria-current={akt ? 'page' : undefined}
                      className={`flex min-h-11 items-center rounded-xl px-3.5 font-semibold no-underline hover:bg-plocha ${akt ? 'bg-plocha text-akcent-tmavy' : 'text-text'}`}
                    >
                      {n.text}
                    </Link>
                  </li>
                )
              })}
              <li className="mt-2 border-t border-linka pt-3">
                <Link href="/kontakt" className="tlacitko w-full">
                  Napište nám
                </Link>
              </li>
            </ul>
          </nav>
        </details>
      </div>
    </header>
  )
}
