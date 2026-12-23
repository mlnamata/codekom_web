'use client'
import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { najdiCil } from '@/lib/rozcestnik'

const bezeZmeny = () => () => {}

/** Podle adresy, kterou návštěvník zadal, nabídne nejpodobnější stránku. Bez JavaScriptu zůstane obecný text. */
export function HledanaStranka() {
  // Stránka 404 je předem vygenerovaná pro všechny adresy, skutečnou cestu zná jen prohlížeč.
  const cesta = useSyncExternalStore(bezeZmeny, () => window.location.pathname, () => '')
  const cil = cesta ? najdiCil(cesta) : null
  return (
    <div aria-live="polite" className="min-h-[120px]">
      <p className="mt-4 max-w-[34em] md:text-[20px]">
        {cil ? 'V adrese je nejspíš překlep. Hledali jste tohle?' : 'V adrese je překlep, nebo stránka už neexistuje. Zkuste to některým směrem z rozcestníku.'}
      </p>
      <p className="mt-6 flex flex-wrap gap-3">
        {cil ? (
          <Link href={cil.href} className="tlacitko">
            {cil.text}
          </Link>
        ) : null}
        <Link href="/" className={cil ? 'tlacitko-obrys' : 'tlacitko'}>
          Na úvodní stránku
        </Link>
      </p>
    </div>
  )
}
