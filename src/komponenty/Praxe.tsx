'use client'
import Image from 'next/image'
import { useState } from 'react'

interface Ukol {
  klic: string
  nazev: string
  urad: string
  obcan: string
  sprava: { src: string; alt: string }
  telefon: { src: string; alt: string; vyska: number }
}

/** Tři úkoly, které úřad dělá nejčastěji: vlevo co udělá úřad, na telefonu co z toho má občan. Snímky jsou z běžící ukázky. */
const UKOLY: Ukol[] = [
  {
    klic: 'deska',
    nazev: 'Vyvěsit dokument',
    urad: 'Vyplníte název, kategorii a den sejmutí. Záznam o vyvěšení se uloží sám.',
    obcan: 'Dokument najde na desce i v telefonu, se dnem vyvěšení a sejmutí.',
    sprava: { src: '/produkt/sprava-deska.webp', alt: 'Administrace, úřední deska: vyplněný formulář pro vyvěšení záměru pronájmu pozemku se dnem sejmutí 19. 11. 2026.' },
    telefon: { src: '/produkt/telefon-deska.webp', alt: 'Dokument na webu obce v telefonu: stav, kategorie, číslo jednací, den vyvěšení a sejmutí a odkaz na PDF.', vyska: 1214 },
  },
  {
    klic: 'krize',
    nazev: 'Varovat občany',
    urad: 'Zvolíte úroveň, napíšete titulek a jednu až dvě věty. Vydat hlášení může jen správce obce.',
    obcan: 'Na webu i v aplikaci svítí nahoře vždy jen to nejzávažnější hlášení.',
    sprava: { src: '/produkt/sprava-krize.webp', alt: 'Administrace, krizová hlášení: zvolená úroveň Výstraha a vyplněný titulek o silném větru.' },
    telefon: { src: '/produkt/aplikace-prehled.webp', alt: 'Aplikace na telefonu: nahoře červené krizové hlášení o vodě, pod ním poplatky k úhradě a články obce.', vyska: 1312 },
  },
  {
    klic: 'zavada',
    nazev: 'Vyřešit závadu',
    urad: 'U hlášení změníte stav a napíšete odpověď. Každé má číslo, takže se žádné neztratí.',
    obcan: 'Závadu nahlásí z místa, i s fotkou, a sleduje, jak se řeší.',
    sprava: { src: '/produkt/sprava-zavady.webp', alt: 'Administrace, hlášení závad: nesvítící lampa u zastávky se stavem Přijato a polem pro veřejnou odpověď.' },
    telefon: { src: '/produkt/aplikace-nahlasit.webp', alt: 'Aplikace na telefonu: výběr druhu závady, například díra v silnici nebo osvětlení.', vyska: 1312 },
  },
]

/** Na počítači přepínač se snímky vpravo, na telefonu rozbalovací seznam. */
export function Praxe() {
  const [aktivni, setAktivni] = useState(0)
  return (
    <div className="praxe">
      {UKOLY.map((u, i) => {
        const otevreny = i === aktivni
        return (
          <div key={u.klic} className="praxe-ukol">
            <h3>
              <button type="button" aria-expanded={otevreny} aria-controls={`praxe-${u.klic}`} onClick={() => setAktivni(i)}>
                {u.nazev}
              </button>
            </h3>
            <div id={`praxe-${u.klic}`} className="praxe-obsah" hidden={!otevreny}>
              <div className="praxe-snimky">
                <div className="praxe-papir">
                  <span className="list-pripinacek" aria-hidden="true" />
                  <Image src={u.sprava.src} alt={u.sprava.alt} width={1600} height={1075} sizes="(min-width: 1024px) 760px, 100vw" className="praxe-sprava" />
                </div>
                <div className="telefon">
                  <Image src={u.telefon.src} alt={u.telefon.alt} width={640} height={u.telefon.vyska} sizes="236px" />
                </div>
              </div>
              <div className="praxe-popis">
                <p>
                  <strong>Úřad:</strong> {u.urad}
                </p>
                <p>
                  <strong>Občan:</strong> {u.obcan}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
