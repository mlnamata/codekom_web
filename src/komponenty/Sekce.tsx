import { kotva } from '@/lib/obsah'
import type { ReactNode } from 'react'

/** Část textové stránky: nadpis vlevo, text vpravo. Na telefonu pod sebou. */
export function Sekce({ nadpis, children }: { nadpis: string; children: ReactNode }) {
  const id = kotva(nadpis)
  return (
    <section aria-labelledby={id} className="grid gap-x-12 gap-y-4 border-t border-linka pt-7 lg:grid-cols-[270px_1fr]">
      <h2 id={id} className="scroll-mt-28 !text-[26px] leading-tight">
        {nadpis}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}
