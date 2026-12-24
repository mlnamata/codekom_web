import type { Metadata } from 'next'
import Link from 'next/link'
import { Sekce } from '@/komponenty/Sekce'
import { StrankaHero } from '@/komponenty/StrankaHero'
import { VyzvaSekce } from '@/komponenty/VyzvaSekce'
import {
  DOPLNIT_CENU_ZARIZENI,
  HODINOVKA_EXPERTA,
  SOUCASTKY_CHYTRA_OBEC,
  STITEK_CENY,
  TEXT_BEZ_INTERNETU,
  kc,
  type BezInternetu,
  type SoucastkaKatalogu,
} from '@/lib/cenik'
import { nactiStranku } from '@/lib/obsah'
import { proNavstevnika, zobrazitZnacky } from '@/lib/znacky'

const stranka = nactiStranku('katalog')

export const metadata: Metadata = {
  title: stranka.title,
  description: stranka.description,
  alternates: { canonical: '/katalog' },
}

const text = (t: string) => (zobrazitZnacky() ? t : proNavstevnika(t))

const BARVA_INTERNETU: Record<BezInternetu, string> = {
  ano: 'text-[#0b5a43]',
  ne: 'text-[#8a1c1c]',
  overit: 'text-[#6b4a00]',
}

/** Skupiny katalogu v pořadí, v jakém se kategorie poprvé objeví. */
function skupiny(): { nazev: string; zarizeni: SoucastkaKatalogu[] }[] {
  const mapa = new Map<string, SoucastkaKatalogu[]>()
  for (const z of SOUCASTKY_CHYTRA_OBEC) mapa.set(z.kategorie, [...(mapa.get(z.kategorie) ?? []), z])
  return [...mapa].map(([nazev, zarizeni]) => ({ nazev, zarizeni }))
}

export default function Katalog() {
  const KATALOG = skupiny()
  return (
    <>
      <StrankaHero
        nadpis="Katalog zařízení"
        popis="Brána v budově řídí topení a čidla i bez internetu. U zámků to záleží na zařízení, u každého je to uvedeno. Zámek jde vždy otevřít mechanickým klíčem a ochrana proti mrazu nezávisí na cloudu."
        tlacitka={[{ href: '/kontakt', text: 'Domluvit prohlídku budovy', primarni: true }]}
      />
      <p className="obal py-10 md:py-14 md:text-[20px]">
        Zařízení se platí jednorázově podle prohlídky budovy, montáž hodinovou sazbou experta {kc(HODINOVKA_EXPERTA)} bez DPH. Ceny jsou orientační ceny „od“ bez DPH. Měsíční poplatek modulu je v{' '}
        <Link href="/cenik" className="odkaz font-semibold text-akcent-tmavy">
          ceníku
        </Link>
        .
      </p>

      <div className="kniha">
        <div className="obal">
        {KATALOG.map((skupina) => (
          <Sekce key={skupina.nazev} nadpis={skupina.nazev}>
            <ul className="space-y-12">
              {skupina.zarizeni.map((z) => (
                <li key={z.klic} className="grid gap-x-12 gap-y-4 md:grid-cols-[1fr_260px]">
                  <div>
                    <h3 className="text-[25px] tracking-[-0.015em]">{z.nazev}</h3>
                    <p className="mt-1 text-[17px]">{z.popis}</p>
                    <p className="mt-1 text-[17px]">{z.prinos}</p>
                    {z.poznamka ? <p className="mt-2 text-[16px] text-sediva">{text(z.poznamka)}</p> : null}
                  </div>
                  <dl className="grid content-start gap-3 rounded-lg bg-plocha p-5 text-[17px]">
                    <div>
                      <dt className="text-[15px] text-sediva">Cena</dt>
                      <dd className={z.cenaOd !== undefined ? 'font-bold text-noc' : ''}>
                        {z.cenaOd !== undefined ? `od ${kc(z.cenaOd)} bez DPH za ${z.jednotka === 'ks' ? 'kus' : z.jednotka}` : zobrazitZnacky() ? DOPLNIT_CENU_ZARIZENI : 'v nabídce po prohlídce budovy'}
                      </dd>
                    </div>
                    {z.bezInternetu ? (
                      <div>
                        <dt className="text-[15px] text-sediva">Funguje bez internetu</dt>
                        <dd className={`font-bold ${BARVA_INTERNETU[z.bezInternetu]}`}>{TEXT_BEZ_INTERNETU[z.bezInternetu]}</dd>
                      </div>
                    ) : null}
                    {z.standard ? (
                      <div>
                        <dt className="text-[15px] text-sediva">Spojení</dt>
                        <dd>{text(z.standard)}</dd>
                      </div>
                    ) : null}
                  </dl>
                </li>
              ))}
            </ul>
          </Sekce>
        ))}
        </div>
      </div>
      <p className="obal stitek !mt-8">{STITEK_CENY}</p>

      <VyzvaSekce
        nadpis="Prohlídka budovy"
        perex="Napište, o které budovy jde: sál, škola, hasičárna nebo úřad. Po prohlídce pošleme nabídku zařízení a montáže."
        tlacitka={[
          { href: '/kontakt', text: 'Kontakt a nabídka', primarni: true },
          { href: '/cenik', text: 'Ceník' },
        ]}
      />
    </>
  )
}
