/** Z nastavení kalkulačky vytvoří položky nabídky, součty a text poptávky. Čisté funkce, nic se neodesílá. */
import {
  CENA_BUDOVY,
  CENA_URADU,
  CENY_WEBU,
  HODINOVKA_EXPERTA,
  MESICNI_DOPLNKY,
  POPLATEK_NASAZENI,
  VELIKOSTI_KALKULACKY,
  cenaHlasovehoBota,
  cislo,
  jeNaMiru,
  kc,
  spocitej,
  spocitejJednorazove,
  type KlicUrovne,
} from './cenik'

export interface Nastaveni {
  velikost: number
  uroven: KlicUrovne
  urad: boolean
  budovy: number
  hodiny: number
  sekundy: number
  doplnky: string[]
}

export const NAZVY_UROVNI: Record<KlicUrovne, string> = { zaklad: 'Základ', pokrocily: 'Pokročilý', advance: 'Advance' }

/** AI asistent bude v úrovni Advance v ceně, jako doplněk se u ní nenabízí. */
export const jeDoplnekNavic = (klic: string, uroven: KlicUrovne) => !(klic === 'ai-asistent' && uroven === 'advance')
export const platneDoplnky = (n: Pick<Nastaveni, 'doplnky' | 'uroven'>) => n.doplnky.filter((k) => jeDoplnekNavic(k, n.uroven))

export interface Polozka {
  nazev: string
  /** null = cenu pošleme v nabídce (obec nad 10 000 obyvatel). */
  cena: number | null
}

export interface Podklad {
  velikost: string
  mesicne: Polozka[]
  jednorazove: Polozka[]
  /** Zájem o služby, které ještě neběží: předběžná cena mimo součty i mimo usnesení. */
  zajem: Polozka[]
  mesicneCelkem: number | null
  jednorazoveCelkem: number
  rocneCelkem: number | null
  prvniRok: number | null
}

export function sestavPodklad(n: Nastaveni): Podklad {
  const naMiru = jeNaMiru(n.velikost)
  const v = Math.min(2, Math.max(0, n.velikost))
  const bot = cenaHlasovehoBota(n.sekundy)
  const mesicne: Polozka[] = [
    { nazev: `Web obce s úřední deskou a aplikací pro občany, úroveň ${NAZVY_UROVNI[n.uroven]}`, cena: naMiru ? null : CENY_WEBU[n.uroven][v]! },
    ...(n.urad ? [{ nazev: 'Digitální úřad', cena: naMiru ? null : CENA_URADU[v]! }] : []),
  ]
  const zajem: Polozka[] = [
    ...(n.budovy ? [{ nazev: `Chytré budovy, počet budov: ${n.budovy}`, cena: n.budovy * CENA_BUDOVY }] : []),
    ...(n.sekundy ? [{ nazev: `AI hlasový bot, ${cislo(Math.round(n.sekundy / 60))} minut hovorů měsíčně, ${bot.nazev}`, cena: bot.cena }] : []),
    ...MESICNI_DOPLNKY.filter((d) => platneDoplnky(n).includes(d.klic)).map((d) => ({ nazev: d.nazev, cena: d.cenaOd })),
  ]
  const jednorazove: Polozka[] = [
    { nazev: `Nasazení webu, úroveň ${NAZVY_UROVNI[n.uroven]}`, cena: POPLATEK_NASAZENI[n.uroven] },
    ...(n.hodiny ? [{ nazev: `Práce experta, ${n.hodiny} h po ${kc(HODINOVKA_EXPERTA)}`, cena: n.hodiny * HODINOVKA_EXPERTA }] : []),
  ]
  const mesicneCelkem = naMiru ? null : spocitej(n.velikost, n.uroven, n.urad, 0)
  const jednorazoveCelkem = spocitejJednorazove(n.uroven, n.hodiny)
  const rocneCelkem = mesicneCelkem === null ? null : mesicneCelkem * 12
  return {
    velikost: VELIKOSTI_KALKULACKY[n.velikost]?.nazev ?? VELIKOSTI_KALKULACKY[0].nazev,
    mesicne,
    jednorazove,
    zajem,
    mesicneCelkem,
    jednorazoveCelkem,
    rocneCelkem,
    prvniRok: rocneCelkem === null ? null : rocneCelkem + jednorazoveCelkem,
  }
}

export const cenaTextem = (cena: number | null) => (cena === null ? 'v nabídce' : `od ${kc(cena)}`)

/** Text poptávky do e-mailu nebo datové zprávy. */
export function textPoptavky(n: Nastaveni, obec: string, odkaz: string): string {
  const p = sestavPodklad(n)
  const radek = (x: Polozka) => `- ${x.nazev}: ${cenaTextem(x.cena)}`
  return [
    'Dobrý den,',
    '',
    `prosíme o nabídku pro obec ${obec.trim() || '[název obce]'} (${p.velikost}).`,
    '',
    'Máme zájem o (orientační ceny z kalkulačky, bez DPH):',
    ...p.mesicne.map(radek),
    ...p.jednorazove.map((x) => `${radek(x)} jednorázově`),
    ...(p.mesicneCelkem === null ? [] : ['', `Měsíčně celkem ${cenaTextem(p.mesicneCelkem)}, první rok včetně nasazení ${cenaTextem(p.prvniRok)}.`]),
    ...(p.zajem.length ? ['', 'Zajímají nás i připravované služby (předběžné ceny měsíčně):', ...p.zajem.map(radek)] : []),
    '',
    `Výpočet: ${odkaz}`,
    '',
    'Co dnes používáme na web, úřední desku a hlášení občanům:',
    'Co bychom chtěli změnit:',
    '',
    'Děkujeme',
  ].join('\n')
}
