import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const FONTY = resolve(process.cwd(), 'node_modules', '@fontsource', 'overpass', 'files')

/**
 * Overpass pro obrázky OpenGraph, proměnný řez satori neumí. Rozšířená latinka je samostatná rodina:
 * pod stejným jménem by satori vzal písmena s háčky z prvního řezu, který je má, a nadpis by měl dvě tloušťky.
 */
export const PISMO_OG = 'Overpass600, Overpass600Ext'
export const PISMO_OG_TUCNE = 'Overpass800, Overpass800Ext'

export function fontyOg() {
  const f = (rez: 600 | 800, sada: 'latin' | 'latin-ext') => readFileSync(join(FONTY, `overpass-${sada}-${rez}-normal.woff`))
  return ([600, 800] as const).flatMap((rez) => [
    { name: `Overpass${rez}`, data: f(rez, 'latin'), weight: 400 as const, style: 'normal' as const },
    { name: `Overpass${rez}Ext`, data: f(rez, 'latin-ext'), weight: 400 as const, style: 'normal' as const },
  ])
}

/** Modrá smaltovaná cedule jako na webu: bílá linka po obvodu a název. */
export function CeduleOg({ children, velikost = 84 }: { children: string; velikost?: number }) {
  return (
    <div style={{ display: 'flex', padding: 14, borderRadius: 26, background: 'linear-gradient(177deg, #1a59bb 0%, #0f479f 38%, #0c3b87 100%)', boxShadow: '0 10px 24px rgba(12, 30, 60, 0.45)' }}>
      <div style={{ display: 'flex', padding: '34px 58px 22px', border: '6px solid #fff', borderRadius: 14, color: '#fff', fontFamily: PISMO_OG_TUCNE, fontSize: velikost, lineHeight: 1.12, letterSpacing: -1.5 }}>{children}</div>
    </div>
  )
}

const svg = (soubor: string): string => `data:image/svg+xml;base64,${readFileSync(resolve(process.cwd(), 'public', 'brand-svg', `${soubor}.svg`)).toString('base64')}`

/** Poměry stran z viewBoxu v public/brand-svg. */
const POMER_ZNAKU = 570 / 430
const POMER_NAZVU = 535 / 87

/** Vodorovné logo jako v záhlaví webu. */
export function LogoOg({ vyska = 58 }: { vyska?: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: vyska * 0.3 }}>
      <img src={svg('znak-cerne')} height={vyska} width={vyska * POMER_ZNAKU} alt="" />
      <img src={svg('nazev-cerne')} height={vyska * 0.6} width={vyska * 0.6 * POMER_NAZVU} alt="" />
    </div>
  )
}

export const VELIKOST_OG = { width: 1200, height: 630 }
