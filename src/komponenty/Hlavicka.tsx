'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { Logo } from './Logo'

export const NAVIGACE = [
  { href: '/ukazky', text: 'Šablony' },
  { href: '/urovne', text: 'Úrovně' },
  { href: '/cenik', text: 'Ceník' },
  { href: '/katalog', text: 'Katalog' },
  { href: '/co-umime', text: 'Co umíme' },
  { href: '/pro-koho', text: 'Pro koho' },
  { href: '/prechod', text: 'Přechod' },
]

/**
 * Tmavé skleněné záhlaví s aktivním stavem a rozmazáním pozadí.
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
    <header className="na-tmave sticky top-0 z-40 border-b border-white/10 bg-noc/90 backdrop-blur-xl">
      <a
        href="#obsah"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-noc focus: focus:outline-3 focus:outline-akcent-tmavy"
      >
        Přeskočit na obsah
      </a>
      <div className="obal flex min-h-[72px] items-center justify-between gap-6">
        <Link href="/" className="inline-flex min-h-11 shrink-0 items-center transition-opacity hover:opacity-90" aria-label="CodeKom, úvodní stránka">
          <Logo bile />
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
                    className={`inline-flex min-h-11 items-center whitespace-nowrap px-3 text-[16px] no-underline underline-offset-8 hover:underline ${akt ? 'font-semibold text-white underline decoration-akcent decoration-2' : 'text-white/85 hover:text-white'}`}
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
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg border border-white/30 px-4 font-medium text-white transition-colors hover:bg-white/10 select-none [&::-webkit-details-marker]:hidden">
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true" className="stroke-white">
              <path d="M1 1h16M1 7h16M1 13h16" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Menu</span>
          </summary>
          <nav aria-label="Hlavní" className="absolute right-0 top-14 w-68 rounded-lg border border-white/15 bg-noc p-3 z-50">
            <ul className="flex flex-col gap-1">
              {NAVIGACE.map((n) => {
                const akt = jeAktivni(n.href)
                return (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      aria-current={akt ? 'page' : undefined}
                      className={`flex min-h-11 items-center rounded-xl px-3.5 text-[15px] no-underline transition-colors ${
                        akt
                          ? 'border border-white/15 bg-white/15 font-semibold text-white'
                          : 'text-white/85 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {n.text}
                    </Link>
                  </li>
                )
              })}
              <li className="mt-2 border-t border-white/10 pt-2">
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
