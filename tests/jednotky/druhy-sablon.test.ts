import { describe, expect, it } from 'vitest'
import { DRUHY_SABLON } from '../../src/lib/druhy-sablon'
import { sablonyGalerie } from '../../src/lib/sablony'

describe('výběr šablon', () => {
  const klice = sablonyGalerie().map((s) => s.klic)
  const zarazene: string[] = DRUHY_SABLON.flatMap((d) => [...d.sablony])
  it('každá šablona je aspoň v jedné skupině', () => {
    expect(klice.filter((k) => !zarazene.includes(k))).toEqual([])
  })
  it('skupiny neobsahují neexistující šablonu', () => {
    expect(zarazene.filter((k) => !klice.includes(k))).toEqual([])
  })
})
