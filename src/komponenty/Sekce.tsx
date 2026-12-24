import { kotva } from '@/lib/obsah'
import type { ReactNode } from 'react'

/** Část textové stránky v obalu `.kniha`: nadpis v modrém okraji vlevo, text vpravo. Na telefonu pod sebou. */
export function Sekce({ nadpis, children }: { nadpis: string; children: ReactNode }) {
  const id = kotva(nadpis)
  return (
    <section aria-labelledby={id} className="sekce">
      <h2 id={id} className="scroll-mt-28">
        {nadpis}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}
