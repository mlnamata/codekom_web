import { STITEK_CENY, kc } from '@/lib/cenik'
import { cenaTextem, sestavPodklad, type Nastaveni, type Polozka } from '@/lib/podklad'

function Radky({ polozky }: { polozky: Polozka[] }) {
  return polozky.map((p) => (
    <tr key={p.nazev}>
      <td>{p.nazev}</td>
      <td>{cenaTextem(p.cena)}</td>
    </tr>
  ))
}

/** Podklad pro jednání rady na jednu A4. Je vidět jen při tisku (třída `podklad` v globals.css). */
export function PodkladProRadu({ n, obec, odkaz, kontakt }: { n: Nastaveni; obec: string; odkaz: string; kontakt: string }) {
  const p = sestavPodklad(n)
  const nazev = obec.trim()
  return (
    <section className="podklad" aria-label="Podklad pro radu">
      <h2>{nazev ? `Web a digitální služby pro obec ${nazev}` : 'Web a digitální služby pro obec'}</h2>
      <p>
        Podklad pro jednání rady nebo zastupitelstva. Dodavatel CodeKom{kontakt ? `, ${kontakt}` : ''}. Velikost obce: {p.velikost}. Ceny jsou bez DPH. {STITEK_CENY}
      </p>

      <h3>Měsíčně</h3>
      <table>
        <tbody>
          <Radky polozky={p.mesicne} />
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Měsíčně celkem</th>
            <td>{cenaTextem(p.mesicneCelkem)}</td>
          </tr>
        </tfoot>
      </table>

      <h3>Jednorázově</h3>
      <table>
        <tbody>
          <Radky polozky={p.jednorazove} />
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Jednorázově celkem</th>
            <td>{cenaTextem(p.jednorazoveCelkem)}</td>
          </tr>
          {p.prvniRok !== null && p.rocneCelkem !== null ? (
            <>
              <tr>
                <th scope="row">První rok (12 měsíců a nasazení)</th>
                <td>od {kc(p.prvniRok)}</td>
              </tr>
              <tr>
                <th scope="row">Každý další rok</th>
                <td>od {kc(p.rocneCelkem)}</td>
              </tr>
            </>
          ) : null}
        </tfoot>
      </table>

      {p.zajem.length ? (
        <>
          <h3>Připravované služby, o které má obec zájem</h3>
          <p>Zatím neběží, nejsou v ceně ani v návrhu usnesení. Ceny měsíčně jsou předběžné.</p>
          <table>
            <tbody>
              <Radky polozky={p.zajem} />
            </tbody>
          </table>
        </>
      ) : null}

      <h3>Podmínky smlouvy</h3>
      <ul>
        <li>Smlouva na dobu neurčitou, obec ji může vypovědět kdykoli bez udání důvodu. Výpovědní doba je 3 měsíce u roční licence a 1 měsíc u měsíčního předplatného.</li>
        <li>Prvních 30 dní je zkušební doba. Když obec smlouvu v té době vypoví, vrátíme celou zaplacenou cenu.</li>
        <li>Export dat je zdarma, za ukončení smlouvy se nic neplatí. Úřední deska běží i při prodlení s platbou.</li>
      </ul>

      <h3>Návrh usnesení</h3>
      <p>Cenu a datum doplňte podle písemné nabídky.</p>
      <p>Rada obce {nazev || '……………………'} (v obci bez rady starosta nebo zastupitelstvo obce) po projednání:</p>
      <ol>
        <li>schvaluje uzavření Smlouvy o poskytování služby CodeKom v rozsahu: {p.mesicne.map((x) => x.nazev).join('; ')}, za cenu …………… Kč bez DPH měsíčně podle nabídky ze dne ……………,</li>
        <li>schvaluje uzavření Smlouvy o zpracování osobních údajů jako přílohy č. 3 této smlouvy,</li>
        <li>pověřuje starostu nebo starostku podpisem obou smluv.</li>
      </ol>
      <p style={{ marginTop: '10pt' }}>Výpočet na webu: {odkaz}</p>
    </section>
  )
}
