import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { ImageResponse } from 'next/og'
import sharp from 'sharp'
import { CeduleOg, LogoOg, PISMO_OG, VELIKOST_OG, fontyOg } from '@/lib/og'
import { najdiSablonu, sablonyGalerie } from '@/lib/sablony'

export const alt = 'Snímek šablony webu obce CodeKom'
export const size = VELIKOST_OG
export const contentType = 'image/png'
export const generateStaticParams = () => sablonyGalerie().map((s) => ({ klic: s.klic }))

export default async function Obrazek({ params }: { params: Promise<{ klic: string }> }) {
  const s = najdiSablonu((await params).klic)
  const snimek = s ? await sharp(readFileSync(resolve(process.cwd(), 'public', s.palety[0]!.snimek.slice(1)))).resize(760).png().toBuffer() : null
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: '#edf1f5', borderBottom: '18px solid #ffcf70', display: 'flex', alignItems: 'center', padding: '56px 56px 48px', gap: 44, fontFamily: PISMO_OG }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, height: 440 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'flex-start' }}>
            <CeduleOg velikost={58}>{s?.nazev ?? 'CodeKom'}</CeduleOg>
            <div style={{ color: '#22262d', fontSize: 32 }}>Šablona webu pro obec</div>
          </div>
          <LogoOg vyska={46} />
        </div>
        {snimek ? <img src={`data:image/png;base64,${snimek.toString('base64')}`} width={620} height={436} alt="" style={{ border: '2px solid #c5ccd5', borderRadius: 10 }} /> : null}
      </div>
    ),
    { ...size, fonts: fontyOg() },
  )
}
