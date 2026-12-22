#!/usr/bin/env node
/**
 * Ověří, že kopie z mlnamata/codecom nikdo ručně neupravil: otisky souborů musí sedět
 * se sdilene.lock.json. Běží bez přístupu ke codecom, proto patří do `pnpm lint` a CI.
 * Soubor se sem kopíruje také, upravujte ho v codecom.
 */
import { Buffer } from 'node:buffer'
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const VYNECHAT = new Set(['node_modules', '.turbo', 'dist', 'coverage'])
const TEXT = /\.(ts|tsx|js|mjs|json|md|css|svg|html|txt)$/

/** Otisk obsahu. U textů nezáleží na CRLF, aby seděl i na Windows. */
export function otisk(soubor) {
  const data = readFileSync(soubor)
  const obsah = TEXT.test(soubor) ? Buffer.from(data.toString('utf8').replaceAll('\r\n', '\n')) : data
  return createHash('sha256').update(obsah).digest('hex').slice(0, 16)
}

/** Všechny soubory cesty (souboru nebo složky) relativně ke kořeni, seřazené. */
export function seznam(koren, cesta) {
  const plna = join(koren, cesta)
  if (!existsSync(plna)) return []
  if (!statSync(plna).isDirectory()) return [cesta]
  return readdirSync(plna)
    .filter((j) => !VYNECHAT.has(j) && !j.endsWith('.tsbuildinfo'))
    .sort()
    .flatMap((j) => seznam(koren, `${cesta}/${j}`))
}

export function zkontroluj(koren) {
  const zamek = JSON.parse(readFileSync(join(koren, 'sdilene.lock.json'), 'utf8'))
  const chyby = []
  const nalezene = new Set(zamek.cesty.flatMap((c) => seznam(koren, c)))
  for (const [soubor, hash] of Object.entries(zamek.soubory)) {
    if (!nalezene.has(soubor)) chyby.push(`chybí ${soubor}`)
    else if (otisk(join(koren, soubor)) !== hash) chyby.push(`změněno ${soubor}`)
  }
  for (const s of nalezene) if (!(s in zamek.soubory)) chyby.push(`navíc ${s}`)
  return { zamek, chyby }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { zamek, chyby } = zkontroluj(resolve(dirname(fileURLToPath(import.meta.url)), '..'))
  if (chyby.length) {
    console.error(`Kopie z codecom nesedí se sdilene.lock.json:\n${chyby.map((c) => `  - ${c}`).join('\n')}`)
    console.error('Změnu udělejte v codecom a tam spusťte: node scripts/sdilene.mjs posli')
    process.exit(1)
  }
  console.log(`sdílené: ${Object.keys(zamek.soubory).length} souborů sedí s codecom ${zamek.commit}`)
}
