import { describe, expect, it } from 'vitest'
import { naHtml, nactiStranku } from '../../src/lib/obsah'
import { BLOKY, MATICE, ROLE, UROVNE } from '../../src/lib/urovne'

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

  it('nehotové funkce editoru nejsou v popisu úrovní', () => {
    const urovne = JSON.stringify([UROVNE, MATICE, BLOKY])
    const [, pripravovane = ''] = nactiStranku('co-umime').telo.split('## Co připravujeme')
    for (const [vUrovnich, vPriprave] of [
      [/naplánuj|naplánovan/i, 'Naplánované zveřejnění'],
      [/starší verz|historie verz/i, 'Obnovení starší verze'],
      [/AI navrh|zkracování|pravopis/i, 'Návrhy textu'],
      [/vlastní kód|vlastní CSS|vložený kód/i, 'Vlastní kód'],
      [/webhook/i, 'přes API'],
      [/fotogaleri|"Galerie|časová osa|odpočet/i, 'Fotogalerie'],
      [/opakovan/i, 'Opakované bloky'],
      [/jazykov/i, 'Jazykové verze'],
      [/z účetnictví/i, 'načtený z účetního programu'],
      [/participativ/i, 'Participativní rozpočet'],
      [/závěrečný účet/i, 'závěrečného účtu'],
      [/před publikací|nepustí na web/i, 'Kontrola přístupnosti celé stránky'],
    ] as const) {
      expect(urovne).not.toMatch(vUrovnich)
      expect(pripravovane).toContain(vPriprave)
    }
  })

  it('hotové podstránky a menu nejsou mezi připravovanými', () => {
    const [hotove = '', pripravovane = ''] = nactiStranku('co-umime').telo.split('## Co připravujeme')
    expect(hotove).toContain('Vlastní podstránky')
    expect(pripravovane).not.toMatch(/podstrán|menu/i)
    expect(MATICE.find((r) => r.funkce.startsWith('Vlastní podstránky'))?.hodnoty[0]).toBe('do 30')
  })

  it('hotový skladatel úvodní stránky není označený jen jako ukázka', () => {
    const [hotove = '', pripravovane = ''] = nactiStranku('co-umime').telo.split('## Co připravujeme')
    expect(hotove).toContain('vlastní z bloků')
    expect(pripravovane).not.toMatch(/sklada|úvodní stránk/i)
    expect(UROVNE.map((u) => u.vUkazce ?? '').join(' ')).not.toMatch(/sklád|úvodní|sloup/i)
    expect(BLOKY.filter((b) => b.od !== 'Základ').map((b) => [b.nazev, b.od])).toEqual([
      ['Vlastní odkazy', 'Pokročilý'],
      ['Na co se lidé ptají', 'Pokročilý'],
      ['Vlastní text', 'Advance'],
    ])
  })

  it('role, které systém nerozlišuje, mají stav', () => {
    expect(ROLE.filter((r) => !r.stav).map((r) => r.role)).toEqual(['Správce obce', 'Redaktor'])
  })
})
