
/**
 * Značky [DOPLNIT: …] a [OVĚŘIT] zůstávají ve zdrojových textech (hlídá je `pnpm kontrola:doplnit`).
 * Návštěvník místo nich čte větu, která říká totéž lidsky: „(doplníme)“ a „(ověřujeme)“.
 * Neověřené tvrzení se tak nikdy netváří jako ověřené.
 * Žluté zvýraznění pro autora zapne proměnná ZNACKY=1, při `pnpm dev` je zapnuté samo.
 */
export const zobrazitZnacky = (): boolean => (process.env.ZNACKY ? process.env.ZNACKY === '1' : process.env.NODE_ENV === 'development')

/** U těchto údajů by po vynechání chyběl smysl, proto zůstane jejich název. */
const S_NAZVEM = new Set(['poskytovatel serveru', 'e-mailová služba', 'e-mailová služba a hosting', 'SMS brána'])

const DOPLNIME = '(doplníme)'

export function proNavstevnika(text: string): string {
  return (
    text
      // Věta, která bez údaje nic neříká, se vynechá celá.
      .replace(/^CodeKom s\.r\.o\., IČO \[DOPLNIT: IČO\], sídlo \[DOPLNIT: sídlo\]\. Společnost patří holdingu \[DOPLNIT: název holdingu\]\.\s*$/, '')
      .replace(/^CodeKom s\.r\.o\., IČO \[DOPLNIT: IČO\], sídlo \[DOPLNIT: sídlo\]\.\s*$/, 'Fakturační údaje doplníme.')
      .replace(/[^.>]*\[DOPLNIT: datum ověření\]\./g, '')
      .replace(/[^.>]*\[DOPLNIT: (?:název holdingu|rozdíl mezi roční a měsíční platbou)\]\./g, '')
      .replace(/\s*\[DOPLNIT: (?:ceník|pilotní obce)\]/g, '')
      .replace(/: \[DOPLNIT: doba migrace\]/g, '')
      .replace(/\b([Cc]ena) \[DOPLNIT: cena zařízení\]/g, '$1 v nabídce')
      .replace(/\[DOPLNIT: cena zařízení\]/g, 'cena v nabídce')
      .replace(/\b([Mm]odely?) \[DOPLNIT\]/g, '$1 podle nabídky')
      .replace(/ověřujeme \[OVĚŘIT\]/g, 'ověřujeme')
      .replace(/\[OVĚŘIT: ([^\]]+)\] (dní|Kč)/g, '$1 $2 (ověřujeme)')
      .replace(/\[OVĚŘIT: ([^\]]+)\]/g, '$1 (ověřujeme)')
      .replace(/\[OVĚŘIT\]/g, '(ověřujeme)')
      .replace(/\[DOPLNIT: ([^\]]+)\]/g, (_, udaj: string) => (S_NAZVEM.has(udaj) ? `${udaj} ${DOPLNIME}` : DOPLNIME))
      .replace(/\[DOPLNIT\]/g, DOPLNIME)
  )
}

/** Totéž pro hotové HTML: mění jen text, ne atributy, a uklidí prázdné odstavce. */
export function znackyVHtml(html: string): string {
  const autor = zobrazitZnacky()
  const vystup = html
    .split(/(<[^>]+>)/)
    .map((kus) => {
      if (kus.startsWith('<')) return kus
      return autor ? kus.replace(/\[(DOPLNIT[^\]]*|OVĚŘIT[^\]]*)\]/g, '<mark class="doplnit">[$1]</mark>') : proNavstevnika(kus)
    })
    .join('')
  return vystup.replace(/<p>\s*<\/p>\s*/g, '')
}

/** Část textu, ve které je jen nevyplněná značka (třeba „Kdo jsme“ bez jmen). Návštěvníkovi se neukáže. */
export const jenZnacka = (md: string): boolean => /^\s*\[DOPLNIT[^\]]*\]\s*$/.test(md)

