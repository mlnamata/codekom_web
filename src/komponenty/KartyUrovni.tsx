import Image from 'next/image'
import Link from 'next/link'
import { STITEK_CENY, kc } from '@/lib/cenik'
import { UROVNE } from '@/lib/urovne'

/** Tři úrovně editoru jako schody: čím víc obec ovládá, tím vyšší stupeň. Každý má snímek obrazovky, na které je nejlépe vidět, co navíc umí. */
export function KartyUrovni() {
  return (
    <>
      <ul className="schody">
        {UROVNE.map((u, i) => (
          <li key={u.klic} className={`schod schod-${i + 1} ${i ? 'na-tmave' : ''}`}>
            <div className="schod-snimek">
              <Image src={u.obrazovky[u.hlavni]!.snimek} alt="" width={1200} height={918} sizes="(min-width: 900px) 480px, 110vw" />
            </div>
            <div className="schod-text">
              <h3 className="text-[36px] tracking-[-0.025em]">
                <Link href={`/urovne/${u.klic}`} className="no-underline after:absolute after:inset-0 hover:underline">
                  {u.nazev}
                </Link>
              </h3>
              <p className="mt-2 font-bold">{u.proKoho}</p>
              <p className="mt-3">{u.popis}</p>
              <p className="schod-cena">
                <strong>od {kc(u.ceny[0])}</strong>
                měsíčně, {u.uzivatele.toLocaleLowerCase('cs-CZ')}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="stitek mt-5">Ceny bez DPH, obec do 500 obyvatel. {STITEK_CENY}</p>
    </>
  )
}
