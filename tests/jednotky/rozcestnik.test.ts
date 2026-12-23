import { describe, expect, it } from 'vitest'
import { CILE, najdiCil, vzdalenost } from '@/lib/rozcestnik'

describe('stránka 404: co návštěvník hledal', () => {
  it('pozná překlep, diakritiku i starou koncovku', () => {
    expect(najdiCil('/cenikk')?.href).toBe('/cenik')
    expect(najdiCil('/cen%C3%ADk.html')?.href).toBe('/cenik')
    expect(najdiCil('/sablony')?.href).toBe('/ukazky')
    expect(najdiCil('/ukazky/neznama-sablona')?.href).toBe('/ukazky')
    expect(najdiCil('/kontakty')?.href).toBe('/kontakt')
    expect(najdiCil('/gdpr')?.href).toBe('/zasady-osobnich-udaju')
  })

  it('nic nenabízí, když se adresa ničemu nepodobá', () => {
    expect(najdiCil('/xyz-12345')).toBeNull()
    expect(najdiCil('/%E0%A4%A')).toBeNull()
    expect(najdiCil('/')).toBeNull()
  })

  it('vzdálenost počítá změněná písmena a adresy se neopakují', () => {
    expect(vzdalenost('cenik', 'cenikk')).toBe(1)
    expect(vzdalenost('', 'abc')).toBe(3)
    expect(new Set(CILE.map((c) => c.href)).size).toBe(CILE.length)
  })
})
