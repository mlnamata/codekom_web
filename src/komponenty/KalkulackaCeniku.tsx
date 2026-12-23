'use client'
import { useEffect, useState, type ChangeEvent } from 'react'
import {
  CENA_BUDOVY,
  CENA_URADU,
  CENY_WEBU,
  HODINOVKA_EXPERTA,
  MESICNI_DOPLNKY,
  STITEK_CENY,
  VELIKOSTI_KALKULACKY,
  cenaDoplnku,
  cenaHlasovehoBota,
  jeNaMiru,
  kc,
  type KlicUrovne,
} from '@/lib/cenik'
import { PodkladProRadu } from '@/komponenty/PodkladProRadu'
import { odkazMailto } from '@/lib/firma'
import { NAZVY_UROVNI, jeDoplnekNavic, platneDoplnky, sestavPodklad, textPoptavky, type Nastaveni } from '@/lib/podklad'

const UROVNE = (Object.keys(NAZVY_UROVNI) as KlicUrovne[]).map((klic) => ({ klic, nazev: NAZVY_UROVNI[klic] }))

const POPIS_UROVNE: Record<KlicUrovne, string> = {
  zaklad: 'Píšete obsah do hotové šablony',
  pokrocily: 'Skládáte stránky z bloků, víc lidí a schvalování',
  advance: 'Upravujete skoro vše, AI asistent v ceně',
}

const poleInput = 'mt-1.5 block min-h-12 w-full rounded-xl border-2 border-[#8792a1] bg-white px-3 text-[18px] text-text focus:border-akcent-tmavy'

const omez = (n: number, max: number) => Math.max(0, Math.min(max, Math.floor(n) || 0))

const VYCHOZI: Nastaveni = { velikost: 0, uroven: 'zaklad', urad: false, budovy: 0, hodiny: 0, sekundy: 0, doplnky: [] }

/** Nastavení kalkulačky z adresy (?v=1&u=advance…). Web nic neukládá, stav je jen v odkazu. */
function zAdresy(hledat: string): Nastaveni {
  const p = new URLSearchParams(hledat)
  const uroven = UROVNE.find((u) => u.klic === p.get('u'))?.klic ?? VYCHOZI.uroven
  return {
    velikost: omez(Number(p.get('v')), VELIKOSTI_KALKULACKY.length - 1),
    uroven,
    urad: p.get('d') === '1',
    budovy: omez(Number(p.get('b')), 50),
    hodiny: omez(Number(p.get('h')), 500),
    sekundy: omez(Number(p.get('s')), 6000000),
    doplnky: (p.get('x') ?? '').split(',').filter((k) => MESICNI_DOPLNKY.some((d) => d.klic === k)),
  }
}

function doAdresy(n: Nastaveni): string {
  const p = new URLSearchParams()
  if (n.velikost) p.set('v', String(n.velikost))
  if (n.uroven !== VYCHOZI.uroven) p.set('u', n.uroven)
  if (n.urad) p.set('d', '1')
  if (n.budovy) p.set('b', String(n.budovy))
  if (n.hodiny) p.set('h', String(n.hodiny))
  if (n.sekundy) p.set('s', String(n.sekundy))
  if (n.doplnky.length) p.set('x', n.doplnky.join(','))
  const q = p.toString()
  return q ? `?${q}` : ''
}

/** `email` a `kontakt` jsou z proměnných FIRMA_*. Bez e-mailu zůstane jen kopírování textu poptávky. */
export function KalkulackaCeniku({ email, kontakt }: { email: string | null; kontakt: string }) {
  const [n, setN] = useState<Nastaveni>(VYCHOZI)
  const [nacteno, setNacteno] = useState(false)
  const [zprava, setZprava] = useState('')
  /** Název obce je jen v paměti stránky: nejde do adresy ani na server. */
  const [obec, setObec] = useState('')
  const [odkaz, setOdkaz] = useState('')
  const [otevreno, setOtevreno] = useState(false)
  const zmen = (cast: Partial<Nastaveni>) => setN((stare) => ({ ...stare, ...cast }))

  // Po načtení převezme nastavení z odkazu, pak ho při každé změně zapisuje zpět do adresy.
  useEffect(() => {
    // Adresu zná až prohlížeč; při vykreslení na serveru i při hydrataci musí být výchozí stav stejný.
    const zOdkazu = zAdresy(window.location.search)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setN(zOdkazu)
    if (zOdkazu.hodiny || zOdkazu.sekundy || zOdkazu.doplnky.length) setOtevreno(true)
    setNacteno(true)
  }, [])
  useEffect(() => {
    if (!nacteno) return
    const adresa = `${window.location.pathname}${doAdresy(n)}${window.location.hash}`
    window.history.replaceState(null, '', adresa)
    // Odkaz potřebuje adresu webu, kterou zná až prohlížeč.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOdkaz(`${window.location.origin}${window.location.pathname}${doAdresy(n)}#kalkulacka`)
  }, [n, nacteno])

  const naMiru = jeNaMiru(n.velikost)
  const podklad = sestavPodklad(n)
  const pocetDalsich = platneDoplnky(n).length + (n.sekundy > 0 ? 1 : 0) + (n.hodiny > 0 ? 1 : 0)
  const bot = cenaHlasovehoBota(n.sekundy)
  const doplnky = cenaDoplnku(platneDoplnky(n))
  const pridavky = bot.cena + doplnky
  const cislo = (max: number, klic: 'budovy' | 'hodiny') => (e: ChangeEvent<HTMLInputElement>) =>
    zmen({ [klic]: omez(Number(e.target.value), max) })

  const kopiruj = async (text: string, hotovo: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setZprava(hotovo)
    } catch {
      setZprava('Prohlížeč kopírování nepovolil. Zkopírujte adresu stránky z adresního řádku, výpočet je v ní uložený.')
    }
  }

  const vytiskni = () => {
    const html = document.documentElement
    html.classList.add('tisk-podkladu')
    const uklid = () => {
      html.classList.remove('tisk-podkladu')
      window.removeEventListener('afterprint', uklid)
    }
    window.addEventListener('afterprint', uklid)
    window.print()
  }

  const shrnuti = naMiru ? (pridavky > 0 ? `${kc(pridavky)} + web podle nabídky` : 'Cenu pošleme v nabídce') : kc(podklad.mesicneCelkem ?? 0)

  return (
    <>
    <div className="mt-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Dokud se kalkulačka nenačte, jsou pole neaktivní: změna před načtením by se ztratila a cena by neodpovídala výběru. */}
        <fieldset disabled={!nacteno} aria-busy={!nacteno} className="m-0 grid min-w-0 content-start gap-9 border-0 p-0 lg:col-span-7">
          <fieldset className="volby">
            <legend>Kolik má obec obyvatel</legend>
            <div className="volby-velikost">
              {VELIKOSTI_KALKULACKY.map((v, i) => (
                <label key={v.klic} className="volba">
                  <input type="radio" name="velikost" checked={n.velikost === i} onChange={() => zmen({ velikost: i })} />
                  <span>{v.nazev}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="volby">
            <legend>Úroveň editoru</legend>
            {UROVNE.map((u) => (
              <label key={u.klic} className="volba">
                <input type="radio" name="uroven" checked={n.uroven === u.klic} onChange={() => zmen({ uroven: u.klic })} />
                <span>
                  <strong>{u.nazev}</strong>
                  <span className="volba-popis">{POPIS_UROVNE[u.klic]}</span>
                </span>
                <span className="volba-cena">{naMiru ? 'v nabídce' : `od ${kc(CENY_WEBU[u.klic][n.velikost]!)}`}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="volby">
            <legend>Moduly navíc</legend>
            <label className="volba">
              <input type="checkbox" checked={n.urad} onChange={(e) => zmen({ urad: e.target.checked })} />
              <span>
                <strong>Digitální úřad</strong>
                <span className="volba-popis">Poplatky, rezervace, hlášení závad a podání</span>
              </span>
              <span className="volba-cena">{naMiru ? 'v nabídce' : `od ${kc(CENA_URADU[n.velikost]!)}`}</span>
            </label>
            <div className="volba">
              <input type="checkbox" id="budovy-ano" checked={n.budovy > 0} onChange={(e) => zmen({ budovy: e.target.checked ? 1 : 0 })} />
              <label htmlFor="budovy-ano">
                <strong>Chytré budovy</strong>
                <span className="volba-popis">Topení, zámky a čidla v obecních budovách</span>
              </label>
              <span className="volba-cena">od {kc(CENA_BUDOVY)} za budovu</span>
              {n.budovy > 0 ? (
                <label className="volba-pocet">
                  Počet budov
                  <input type="number" min={1} max={50} inputMode="numeric" className={poleInput} value={n.budovy} onChange={cislo(50, 'budovy')} />
                </label>
              ) : null}
            </div>
          </fieldset>

          <details className="volby volby-dalsi" open={otevreno} onToggle={(e) => setOtevreno(e.currentTarget.open)}>
            <summary>
              <span>
                Hlasový bot, doplňky a práce navíc
                <span className="volba-popis">{pocetDalsich ? `Vybráno: ${pocetDalsich}` : 'Nepovinné, jde přidat i později'}</span>
              </span>
            </summary>
            <div className="grid gap-5 pt-2">
              <label className="block font-bold text-text">
                Minuty hovorů AI hlasového bota za měsíc
                <span className="block text-[16px] font-normal text-sediva">Účtuje se po sekundách, počítáme nejlevnější variantu.</span>
                <input
                  type="number"
                  min={0}
                  max={100000}
                  inputMode="numeric"
                  className={poleInput}
                  value={Math.round(n.sekundy / 60)}
                  onChange={(e) => zmen({ sekundy: omez(Number(e.target.value), 100000) * 60 })}
                />
              </label>
              <fieldset>
                <legend className="font-bold text-text">Měsíční digitální doplňky</legend>
                <ul className="mt-1">
                  {MESICNI_DOPLNKY.map((d) => {
                    const vCene = !jeDoplnekNavic(d.klic, n.uroven)
                    return (
                      <li key={d.klic}>
                        <label className="volba volba-mala">
                          <input
                            type="checkbox"
                            checked={vCene || n.doplnky.includes(d.klic)}
                            disabled={vCene}
                            onChange={(e) => zmen({ doplnky: e.target.checked ? [...n.doplnky, d.klic] : n.doplnky.filter((x) => x !== d.klic) })}
                          />
                          <span>{d.nazev}</span>
                          <span className="volba-cena">{vCene ? 'v ceně úrovně' : `od ${kc(d.cenaOd)}`}</span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </fieldset>
              <label className="block font-bold text-text">
                Hodiny práce experta navíc
                <span className="block text-[16px] font-normal text-sediva">{kc(HODINOVKA_EXPERTA)} za hodinu bez DPH, jednorázově</span>
                <input type="number" min={0} max={500} inputMode="numeric" className={poleInput} value={n.hodiny} onChange={cislo(500, 'hodiny')} />
              </label>
            </div>
          </details>
        </fieldset>

        {/* Na telefonu je výsledek až pod formulářem, proto lišta s cenou drží u spodního okraje obrazovky. */}
        <div className="neTisknout sticky bottom-3 z-20 -mt-2 lg:hidden" aria-hidden="true">
          <div className="na-tmave flex items-center justify-between gap-3 rounded-2xl bg-noc px-5 py-3 text-white shadow-lg">
            <span className="text-[16px]">Měsíčně od</span>
            <span className="text-[20px] font-extrabold">{shrnuti}</span>
          </div>
        </div>

        <div className="vysledek na-tmave rounded-3xl bg-noc p-6 text-white md:p-7 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <div aria-live="polite">
            {naMiru ? (
              <>
                <p className="text-[28px] font-extrabold leading-tight">Cenu pošleme v nabídce</p>
                <p className="mt-1">pro obce nad 10&nbsp;000 obyvatel</p>
              </>
            ) : (
              <>
                <p>Orientačně od</p>
                <p className="text-[48px] font-extrabold leading-none tracking-tight">{kc(podklad.mesicneCelkem ?? 0)}</p>
                <p className="mt-1">měsíčně bez DPH</p>
              </>
            )}
            {n.sekundy > 0 ? (
              <p className="mt-2 text-[16px]">
                {naMiru ? 'Hlasový bot' : 'Z toho hlasový bot'} {kc(bot.cena)}, {bot.nazev}
              </p>
            ) : null}
            {doplnky > 0 ? (
              <p className="mt-1 text-[16px]">
                {naMiru ? 'Digitální doplňky' : 'Z toho digitální doplňky'} {kc(doplnky)}
              </p>
            ) : null}

            <dl className="mt-5 border-t border-white/30 pt-4 text-[17px]">
              <div className="flex justify-between gap-4 py-1">
                <dt>Jednorázově nasazení{n.hodiny > 0 ? ` a ${n.hodiny} h experta` : ''}</dt>
                <dd className="whitespace-nowrap font-bold">od {kc(podklad.jednorazoveCelkem)}</dd>
              </div>
              {podklad.prvniRok !== null && podklad.rocneCelkem !== null ? (
                <>
                  <div className="flex justify-between gap-4 py-1">
                    <dt>První rok celkem</dt>
                    <dd className="whitespace-nowrap font-bold">od {kc(podklad.prvniRok)}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-1">
                    <dt>Každý další rok</dt>
                    <dd className="whitespace-nowrap font-bold">od {kc(podklad.rocneCelkem)}</dd>
                  </div>
                </>
              ) : null}
            </dl>
          </div>

          <div className="mt-5 grid gap-2.5 border-t border-white/30 pt-5">
            <label className="block font-bold">
              Název obce
              <span className="block text-[15px] font-normal text-sediva-tma">Do podkladu a poptávky. Nikam se neodesílá ani neukládá.</span>
              <input type="text" autoComplete="off" maxLength={80} disabled={!nacteno} className={poleInput} value={obec} onChange={(e) => setObec(e.target.value)} />
            </label>
            <button type="button" onClick={vytiskni} disabled={!nacteno} className="tlacitko mt-2 w-full">
              Vytisknout podklad pro radu
            </button>
            {email ? (
              <a href={odkazMailto(email, `Poptávka webu pro obec ${obec}`.trim(), textPoptavky(n, obec, odkaz))} className="tlacitko-obrys w-full">
                Napsat poptávku e-mailem
              </a>
            ) : null}
            <button type="button" disabled={!nacteno} onClick={() => kopiruj(textPoptavky(n, obec, odkaz), 'Text poptávky je zkopírovaný. Vložte ho do e-mailu nebo datové zprávy.')} className="tlacitko-obrys w-full">
              Zkopírovat text poptávky
            </button>
            <button type="button" disabled={!nacteno} onClick={() => kopiruj(odkaz, 'Odkaz na výpočet je zkopírovaný. Pošlete ho radě.')} className="tlacitko-obrys w-full">
              Zkopírovat odkaz na výpočet
            </button>
            <p className="min-h-6 text-[16px]" role="status">
              {zprava}
            </p>
          </div>

          <p className="stitek">{STITEK_CENY}</p>
        </div>
      </div>
    </div>
    <PodkladProRadu n={n} obec={obec} odkaz={odkaz} kontakt={kontakt} />
    </>
  )
}
