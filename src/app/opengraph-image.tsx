import { ImageResponse } from 'next/og'
import { CeduleOg, LogoOg, PISMO_OG, VELIKOST_OG, fontyOg } from '@/lib/og'

export const alt = 'CodeKom: web, úřední deska a aplikace pro obce'
export const size = VELIKOST_OG
export const contentType = 'image/png'

export default function Obrazek() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '70px 72px 56px', background: '#edf1f5', borderBottom: '18px solid #ffcf70', fontFamily: PISMO_OG }}>
        <div style={{ display: 'flex' }}>
          <CeduleOg>Web, úřední deska a aplikace pro obce</CeduleOg>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <LogoOg />
          <div style={{ color: '#22262d', fontSize: 32 }}>Od 590 Kč měsíčně bez DPH</div>
        </div>
      </div>
    ),
    { ...size, fonts: fontyOg() },
  )
}
