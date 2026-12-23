import Image from 'next/image'
import Link from 'next/link'
import { STITEK_CENY, kc } from '@/lib/cenik'
import { UROVNE } from '@/lib/urovne'

/** Tři úrovně editoru, každá se snímkem obrazovky, na které je nejlépe vidět, co navíc umí. */
export function KartyUrovni() {
  return (
    <>
      <ul className="grid gap-6 md:grid-cols-3">
        {UROVNE.map((u) => (
          <li key={u.klic} className="karta-urovne">
            <div className="karta-urovne-snimek">
              <Image src={u.obrazovky[u.hlavni]!.snimek!} alt="" width={1200} height={918} sizes="(min-width: 1080px) 340px, (min-width: 768px) 33vw, 100vw" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-[28px]">
                <Link href={`/urovne/${u.klic}`} className="no-underline after:absolute after:inset-0 hover:underline">
                  {u.nazev}
                </Link>
              </h3>
              <p className="mt-1 font-bold">{u.proKoho}</p>
              <p className="mt-3 flex-1">{u.popis}</p>
              <p className="mt-5">
                <span className="text-[30px] font-extrabold text-noc">od {kc(u.ceny[0])}</span>
                <span className="block text-[16px] text-sediva">měsíčně, {u.uzivatele.toLocaleLowerCase('cs-CZ')}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="stitek mt-4">Ceny bez DPH, obec do 500 obyvatel. {STITEK_CENY}</p>
    </>
  )
}
