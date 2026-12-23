import { describe, expect, it } from 'vitest'
import { sestavPodklad, textPoptavky, type Nastaveni } from '../../src/lib/podklad'

const vychozi: Nastaveni = { velikost: 0, uroven: 'zaklad', urad: false, budovy: 0, hodiny: 0, sekundy: 0, doplnky: [] }

describe('podklad pro radu', () => {
  it('sečte první rok jako 12 měsíců a nasazení', () => {
    const p = sestavPodklad(vychozi)
    expect(p.mesicneCelkem).toBe(590)
    expect(p.rocneCelkem).toBe(7080)
    expect(p.prvniRok).toBe(7080 + 4900)
  })

  it('součet měsíčních položek odpovídá celkové ceně', () => {
    const p = sestavPodklad({ ...vychozi, velikost: 1, uroven: 'advance', urad: true, budovy: 2, hodiny: 3, sekundy: 6000, doplnky: ['anonymizace'] })
    expect(p.mesicne.reduce((s, x) => s + (x.cena ?? 0), 0)).toBe(p.mesicneCelkem)
    expect(p.jednorazove.reduce((s, x) => s + (x.cena ?? 0), 0)).toBe(p.jednorazoveCelkem)
  })

  it('připravované služby nejsou v ceně, v poptávce jsou zvlášť', () => {
    const s = { ...vychozi, budovy: 2, sekundy: 6000, doplnky: ['anonymizace'] }
    const p = sestavPodklad(s)
    expect(p.mesicneCelkem).toBe(590)
    expect(p.mesicne.map((x) => x.nazev).join()).not.toMatch(/budovy|bot|osobních/i)
    expect(p.zajem.map((x) => x.cena)).toEqual([780, 490, 290])
    expect(textPoptavky(s, 'Lhota', '')).toContain('Zajímají nás i připravované služby')
    expect(textPoptavky(vychozi, 'Lhota', '')).not.toContain('připravované')
  })

  it('AI asistenta u Advance nenabízí podruhé', () => {
    const zaklad = sestavPodklad({ ...vychozi, doplnky: ['ai-asistent'] })
    expect([zaklad.mesicneCelkem, zaklad.zajem.length]).toEqual([590, 1])
    const advance = sestavPodklad({ ...vychozi, uroven: 'advance', doplnky: ['ai-asistent'] })
    expect([advance.mesicneCelkem, advance.zajem.length]).toEqual([1490, 0])
  })

  it('nad 10 000 obyvatel neuvádí součty', () => {
    const p = sestavPodklad({ ...vychozi, velikost: 3 })
    expect(p.mesicneCelkem).toBeNull()
    expect(p.prvniRok).toBeNull()
  })

  it('text poptávky má obec, ceny a odkaz', () => {
    const t = textPoptavky(vychozi, ' Javoří Lhota ', 'https://example.cz/cenik')
    expect(t).toContain('pro obec Javoří Lhota (')
    expect(t.replace(/\s/g, ' ')).toContain('Měsíčně celkem od 590 Kč')
    expect(t).toContain('Výpočet: https://example.cz/cenik')
    expect(textPoptavky(vychozi, '', '')).toContain('[název obce]')
  })
})
