import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { adresaWebu } from '@/lib/web'

const ROOT = join(__dirname, '..', '..')

function produkcniPromenne(): Record<string, string> {
  const obsah = readFileSync(join(ROOT, '.env.production'), 'utf8')
  const vysledek: Record<string, string> = {}
  for (const radek of obsah.split('\n')) {
    const cisty = radek.trim()
    if (!cisty || cisty.startsWith('#')) continue
    const i = cisty.indexOf('=')
    vysledek[cisty.slice(0, i)] = cisty.slice(i + 1)
  }
  return vysledek
}

describe('produkční adresy (.env.production)', () => {
  const env = produkcniPromenne()

  it('ukázka obce je platná https adresa bez koncového lomítka', () => {
    expect(env.NEXT_PUBLIC_DEMO_URL).toBe('https://codekom.vercel.app')
  })

  it('adresa firemního webu není napevno, bere se z Vercelu', () => {
    expect(env.NEXT_PUBLIC_SITE_URL).toBeUndefined()
  })
})

describe('adresa firemního webu (src/lib/web.ts)', () => {
  afterEach(() => vi.unstubAllEnvs())

  it('přednost má nastavená adresa, pak adresa projektu ve Vercelu, pak plánovaná', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '')
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', '')
    expect(adresaWebu()).toBe('https://codekomweb.vercel.app')
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'codekom-web.vercel.app')
    expect(adresaWebu()).toBe('https://codekom-web.vercel.app')
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://www.codekom.example/')
    expect(adresaWebu()).toBe('https://www.codekom.example')
  })
})

describe('odkazy do ukázky (src/lib/demo.ts)', () => {
  it('sestaví odkaz na šablonu a paletu z NEXT_PUBLIC_DEMO_URL', async () => {
    vi.resetModules()
    vi.stubEnv('NEXT_PUBLIC_DEMO_URL', 'https://codekom.vercel.app/')
    const { odkazDema } = await import('@/lib/demo')
    expect(odkazDema()).toBe('https://codekom.vercel.app/')
    expect(odkazDema('naves', 2)).toBe('https://codekom.vercel.app/?sablona=naves&paleta=2')
    vi.unstubAllEnvs()
  })

  it('bez NEXT_PUBLIC_DEMO_URL nevrací žádný odkaz', async () => {
    vi.resetModules()
    vi.stubEnv('NEXT_PUBLIC_DEMO_URL', '')
    const { odkazDema, odkazAdministrace } = await import('@/lib/demo')
    expect(odkazDema('naves')).toBeNull()
    expect(odkazAdministrace('zaklad')).toBeNull()
    vi.unstubAllEnvs()
  })
})
