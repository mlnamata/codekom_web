'use client'
import Link from 'next/link'

/** Pád stránky jako úřední oznámení ve vývěsce, tón zná obec z oznámení o přerušení dodávky elektřiny. */
export function OznameniChyby({ kod, znovu, sam = false }: { kod?: string; znovu: () => void; sam?: boolean }) {
  return (
    <div className="obal py-10 md:py-16">
      <div className="vyveska-ram mx-auto max-w-[760px]">
        <p className="vyveska-stit">Úřední deska webu CodeKom</p>
        <div className="vyveska-plocha oznameni-plocha">
          <div className="oznameni" role="alert">
            <span className="list-pripinacek" aria-hidden="true" />
            <h1 className="text-[30px] md:text-[42px]">Oznámení o přerušení stránky</h1>
            <p className="mt-4 md:text-[20px]">Stránka se nenačetla kvůli chybě na naší straně. Zkuste ji načíst znovu, většinou to pomůže.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={znovu} className="tlacitko w-full sm:w-auto">
                Načíst znovu
              </button>
              {/* Mimo běžný layout nemusí fungovat přechod mezi stránkami, proto obyčejný odkaz. */}
              {sam ? (
                <a href="/" className="tlacitko-obrys w-full sm:w-auto">
                  Na úvodní stránku
                </a>
              ) : (
                <Link href="/" className="tlacitko-obrys w-full sm:w-auto">
                  Na úvodní stránku
                </Link>
              )}
            </div>
            <dl className="oznameni-udaje">
              <div>
                <dt>Vyvěšeno</dt>
                <dd>právě teď</dd>
              </div>
              <div>
                <dt>Sejme se</dt>
                <dd>po opravě chyby</dd>
              </div>
              {kod ? (
                <div>
                  <dt>Číslo jednací</dt>
                  <dd>{kod}</dd>
                </div>
              ) : null}
            </dl>
            {kod ? <p className="stitek mt-3">Když nám budete psát, připište číslo jednací. Chybu podle něj najdeme.</p> : null}
          </div>
        </div>
      </div>
    </div>
  )
}
