import { afterEach, describe, expect, it, vi } from 'vitest'
import { vsechnyStranky, naHtml } from '../../src/lib/obsah'
import { jenZnacka, proNavstevnika, znackyVHtml } from '../../src/lib/znacky'

afterEach(() => vi.unstubAllEnvs())

describe('značky pro návštěvníka', () => {
  it('nevyplněný a neověřený údaj řekne slovy', () => {
    expect(proNavstevnika('telefon [DOPLNIT: telefon]')).toBe('telefon (doplníme)')
    expect(proNavstevnika('Limit platí [OVĚŘIT].')).toBe('Limit platí (ověřujeme).')
    expect(proNavstevnika('do [OVĚŘIT: 5] dní')).toBe('do 5 dní (ověřujeme)')
  })

  it('fakturační údaje bez IČO nepředstírá', () => {
    expect(proNavstevnika('CodeKom s.r.o., IČO [DOPLNIT: IČO], sídlo [DOPLNIT: sídlo].')).toBe('Fakturační údaje doplníme.')
  })

  it('žádná stránka nepustí značku k návštěvníkovi', () => {
    vi.stubEnv('ZNACKY', '0')
    for (const s of vsechnyStranky()) expect(naHtml(s.telo).replace(/<[^>]+>/g, ''), s.soubor).not.toMatch(/\[(DOPLNIT|OVĚŘIT)/)
  })

  it('ZNACKY=1 je autorovi zvýrazní', () => {
    vi.stubEnv('ZNACKY', '1')
    expect(znackyVHtml('<p>[DOPLNIT: e-mail]</p>')).toContain('<mark class="doplnit">')
  })

  it('pozná část, která je celá nevyplněná', () => {
    expect(jenZnacka('\n[DOPLNIT: jména]\n')).toBe(true)
    expect(jenZnacka('Text [DOPLNIT: jména]')).toBe(false)
  })
})
