import Image from 'next/image'

interface Snimek {
  src: string
  alt: string
  vyska: number
  telefon?: boolean
}

/** Skutečné obrazovky k modulům na stránce Co umíme. Klíč je nadpis modulu v obsah/prezentace/co-umime.md. */
const SNIMKY: Record<string, Snimek[]> = {
  'Web a úřední deska': [
    { src: '/produkt/navod-deska.webp', alt: 'Administrace: formulář pro vyvěšení dokumentu na úřední desku s kategorií, číslem jednacím a dnem sejmutí.', vyska: 918 },
    { src: '/produkt/telefon-deska.webp', alt: 'Vyvěšený dokument na webu obce v telefonu.', vyska: 1214, telefon: true },
  ],
  'Aplikace pro občany': [
    { src: '/produkt/aplikace-prehled.webp', alt: 'Aplikace: nahoře krizové hlášení o vodě, pod ním poplatky k úhradě a články obce.', vyska: 1312, telefon: true },
    { src: '/produkt/aplikace-nahlasit.webp', alt: 'Aplikace: výběr druhu závady.', vyska: 1312, telefon: true },
  ],
  'Digitální úřad': [
    { src: '/produkt/navod-poplatky.webp', alt: 'Administrace: přehled poplatků, kolik je po splatnosti, uhrazeno a párování plateb z výpisu.', vyska: 918 },
    { src: '/produkt/telefon-zavada.webp', alt: 'Formulář Nahlásit závadu na webu obce v telefonu.', vyska: 1214, telefon: true },
  ],
  'AI asistent': [{ src: '/produkt/navod-asistent.webp', alt: 'Nastavení asistenta: představení, že jde o umělou inteligenci, a odpověď o objížďce s uvedeným zdrojem.', vyska: 918 }],
}

export function SnimkyModulu({ modul }: { modul: string }) {
  const snimky = SNIMKY[modul]
  if (!snimky) return null
  return (
    <div className="snimky-modulu">
      {snimky.map((s) =>
        s.telefon ? (
          <div key={s.src} className="telefon">
            <Image src={s.src} alt={s.alt} width={640} height={s.vyska} sizes="200px" />
          </div>
        ) : (
          <Image key={s.src} src={s.src} alt={s.alt} width={1200} height={s.vyska} sizes="(min-width: 1080px) 520px, 100vw" className="snimky-modulu-sprava" />
        ),
      )}
    </div>
  )
}
