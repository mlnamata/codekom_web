import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'
import { describe, expect, it } from 'vitest'
import { sestavPodklad, type Nastaveni } from '@/lib/podklad'
import { PRIRUCKY, nactiPrirucku, pocetStran, rozeberKapitolu } from '@/lib/prirucky'
import { velikostSouboru } from '@/lib/text'

const VEREJNE = join(process.cwd(), 'public')

describe('příručky', () => {
  it('oddělí platnost a obrázek od textu kapitoly', () => {
    const k = rozeberKapitolu('Napsat aktualitu', 'Platí pro: všechny úrovně.\n\n![Popis](/produkt/a.webp)\n\n1. V menu zvolte Aktuality.')
    expect(k).toEqual({ nadpis: 'Napsat aktualitu', kotva: 'napsat-aktualitu', plati: 'všechny úrovně.', obrazek: { alt: 'Popis', src: '/produkt/a.webp' }, telo: '1. V menu zvolte Aktuality.' })
  })

  it.each(PRIRUCKY)('příručka %s má kapitoly, existující obrázky a PDF', (klic) => {
    const p = nactiPrirucku(klic)
    expect(p.kapitoly.length).toBeGreaterThan(5)
    expect(new Set(p.kapitoly.map((k) => k.kotva)).size).toBe(p.kapitoly.length)
    for (const k of p.kapitoly) {
      expect(k.telo, k.nadpis).not.toBe('')
      if (k.obrazek) expect(existsSync(join(VEREJNE, k.obrazek.src)), k.obrazek.src).toBe(true)
    }
    // Stejná velikost znamená, že se po změně textu znovu spustilo pnpm pdf.
    expect(Math.round(statSync(join(VEREJNE, 'ke-stazeni', p.pdf.soubor)).size / 1024)).toBe(p.pdf.velikostKb)
  })

  it('píše počet stran a velikost souboru česky', () => {
    expect([1, 4, 13].map(pocetStran)).toEqual(['1 strana', '4 strany', '13 stran'])
    expect([188, 3175].map(velikostSouboru)).toEqual(['188 kB', '3,1 MB'])
  })
})

describe('snímky administrace', () => {
  it('jsou ve světlém vzhledu', async () => {
    const snimky = readdirSync(join(VEREJNE, 'produkt')).filter((f) => /^(sprava|navod)-/.test(f))
    expect(snimky.length).toBeGreaterThan(10)
    const svetlost = await Promise.all(
      snimky.map(async (f) => ({ f, jas: (await sharp(join(VEREJNE, 'produkt', f)).resize(1, 1).grayscale().raw().toBuffer())[0]! })),
    )
    expect(svetlost.filter((x) => x.jas < 200)).toEqual([])
  }, 30_000)
})

describe('obchodní příručka', () => {
  it('má v příkladech stejné ceny jako kalkulačka', () => {
    const text = readFileSync(join(process.cwd(), 'docs', 'prirucky', 'obchodni-prirucka.md'), 'utf8')
    const zaklad = { velikost: 0, uroven: 'zaklad', urad: false, budovy: 0, hodiny: 0, sekundy: 0, doplnky: [] } satisfies Nastaveni
    const priklady: [string, Nastaveni][] = [
      ['450 obyvatel', zaklad],
      ['1 200 obyvatel', { ...zaklad, velikost: 1, uroven: 'pokrocily', urad: true }],
      ['4 000 obyvatel', { ...zaklad, velikost: 2, uroven: 'advance', urad: true, budovy: 2 }],
    ]
    for (const [obec, nastaveni] of priklady) {
      const p = sestavPodklad(nastaveni)
      const radek = text.split('\n').find((r) => r.startsWith(`| ${obec} |`)) ?? ''
      const ceny = radek.split('|').slice(3, 6).map((b) => Number(b.replace(/\D/g, '')))
      expect(ceny, obec).toEqual([p.mesicneCelkem, p.jednorazoveCelkem, p.prvniRok])
    }
  })
})
