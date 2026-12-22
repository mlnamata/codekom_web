import { describe, expect, it } from 'vitest'
import { naHtml, nactiStranku } from '../../src/lib/obsah'

describe('fotky z AI v textech', () => {
  it('mají vodoznak a poznámku jen pro čtečky', () => {
    const html = naHtml('- Fotka `prezentace-topeni`. Alt text: Hlavice na radiátoru. Popisek: Ilustrační fotografie vytvořená umělou inteligencí.')
    expect(html).toContain('ai-odznak')
    expect(html).toContain('<span class="sr-only">Ilustrační fotografie vytvořená umělou inteligencí</span>')
  })
})

describe('Co umíme', () => {
  it('nehotové doplňky jsou jen v části Co připravujeme', () => {
    const [hotove = '', pripravovane = ''] = nactiStranku('co-umime').telo.split('## Co připravujeme')
    for (const doplnek of ['LoRaWAN', 'hřbitova', 'Spolujízda', 'AED']) {
      expect(hotove).not.toContain(doplnek)
      expect(pripravovane).toContain(doplnek)
    }
  })
})
