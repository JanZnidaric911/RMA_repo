import Kalkulator from '../components/Kalkulator.jsx'
import '../css/informacije.css'

function Informacije() {
  return (
    <main id="vsebina" className="vsebnik vsebina">
      <title>Praktične informacije | Center ponovne uporabe (CPU)</title>
      <meta name="description" content="Naslovi, delovni čas in telefonske številke centrov ponovne uporabe v Ljubljani, Ormožu, Rogaški Slatini in Slovenskih Konjicah." />

      <h1>Praktične informacije</h1>
      <p className="uvod">
        Na tej strani so zbrani naslovi in delovni čas vseh centrov ponovne uporabe ter navodila,
        kako izdelek oddati ali kupiti.
      </p>

      <section id="enote" className="sklop">
        <h2>Centri in delovni čas</h2>
        {/* ovoj omogoča vodoravno drsenje tabele na ozkem zaslonu, stran sama pa se ne premika */}
        <div className="tabela-ovoj" role="region" aria-labelledby="napis-tabele" tabIndex="0">
          <table className="tabela">
            <caption id="napis-tabele">Delovni čas centrov ponovne uporabe (stanje novembra 2026)</caption>
            <thead>
              <tr>
                <th scope="col">Center</th>
                <th scope="col">Naslov</th>
                <th scope="col">Ponedeljek–petek</th>
                <th scope="col">Sobota</th>
                <th scope="col">Telefon</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">CPU Ljubljana</th>
                <td>Štula 10, 1000 Ljubljana-Šentvid</td>
                <td>torek–petek: 9.00–17.00 <span className="oznaka">ob ponedeljkih zaprto</span></td>
                <td>9.00–17.00</td>
                <td><a href="tel:+38651222019">051 222 019</a></td>
              </tr>
              <tr>
                <th scope="row">CPU Ormož</th>
                <td>Vrazova 9, 2270 Ormož</td>
                <td>7.00–15.00</td>
                <td>po dogovoru</td>
                <td><a href="tel:+38631689920">031 689 920</a></td>
              </tr>
              <tr>
                <th scope="row">CPU Rogaška Slatina</th>
                <td>Tuncovec 10H (zbirni center OKP), 3250 Rogaška Slatina</td>
                <td>8.00–16.00</td>
                <td>8.00–12.30</td>
                <td><a href="tel:+38638103109">03 810 31 09</a></td>
              </tr>
              <tr>
                <th scope="row">CPU Slovenske Konjice</th>
                <td>Tattenbachova 5d, 3210 Slovenske Konjice</td>
                <td>8.00–17.00</td>
                <td><span className="oznaka">zaprto</span></td>
                <td><a href="tel:+38631608556">031 608 556</a></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="namig">Na ozkem zaslonu tabelo povleci levo ali desno.</p>
        <p className="poudarek"><strong>Ob nedeljah so vsi centri zaprti.</strong></p>
      </section>

      <section id="repair-cafe-termini" className="sklop">
        <h2>Termini popravljalnice Repair Café</h2>
        <div className="termin">
          <p className="termin__kdaj">vsak <strong>zadnji petek</strong> v mesecu</p>
          <p className="termin__kje">CPU Slovenske Konjice, Tattenbachova 5d</p>
        </div>
        <p>
          Ker se termini lahko spremenijo, pred obiskom pokliči center ali preveri
          obvestila na njihovi <a href="https://www.facebook.com/CenterPonovneUporabe">strani na Facebooku</a>.
        </p>
      </section>

      <section id="kalkulator-prihranka" className="sklop kartica">
        <h2>Koliko prihraniš z rabljenim izdelkom?</h2>
        <p>Vpiši ceno novega izdelka v trgovini in ceno enakega rabljenega izdelka v CPU.</p>
        <Kalkulator />
      </section>

      <div className="dva-stolpca">
        <section id="oddaja" className="kartica">
          <h2>Kako oddati izdelek</h2>
          <ol>
            <li>Preveri, ali je izdelek čist, cel in še uporaben.</li>
            <li>V delovnem času ga prinesi v najbližji center (glej tabelo zgoraj).</li>
            <li>Pri večjih kosih, kot je pohištvo, center prej pokliči in se dogovori za oddajo.</li>
          </ol>
        </section>

        <section id="nakup" className="kartica">
          <h2>Kako kupiti izdelek</h2>
          <p>
            Rabljeni izdelki so naprodaj v zelenih trgovinah ob centrih v Ormožu, Rogaški Slatini in Slovenskih
            Konjicah. Unikatne izdelke iz predelanih materialov (torbe, nahrbtnike, nakit) lahko kupiš tudi v{' '}
            <a href="https://www.cpu-reuse.com/trgovina">spletni trgovini CPU</a>.
          </p>
          <p>
            Center v Ljubljani deluje kot vstopna točka: izdelke sprejme in jih preusmeri v druge enote, kjer jih
            obnovijo in prodajo.
          </p>
        </section>
      </div>
    </main>
  )
}

export default Informacije
