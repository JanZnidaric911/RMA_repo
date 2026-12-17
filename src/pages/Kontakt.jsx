import { Link } from 'react-router-dom'
import '../css/kontakt.css'

// Razlogi za stik: radijske gumbe izrišemo iz polja, namesto da HTML ponavljamo petkrat.
const razlogi = [
  { id: 'razlog-oddaja', vrednost: 'oddaja', oznaka: 'Oddaja izdelka' },
  { id: 'razlog-nakup', vrednost: 'nakup', oznaka: 'Nakup ali naročilo izdelka' },
  { id: 'razlog-popravilo', vrednost: 'repair-cafe', oznaka: 'Popravljalnica Repair Café' },
  { id: 'razlog-sodelovanje', vrednost: 'sodelovanje', oznaka: 'Sodelovanje (šola, podjetje, prostovoljstvo)' },
  { id: 'razlog-drugo', vrednost: 'drugo', oznaka: 'Drugo' },
]

const centri = [
  { vrednost: '', ime: 'Ni pomembno' },
  { vrednost: 'ljubljana', ime: 'CPU Ljubljana' },
  { vrednost: 'ormoz', ime: 'CPU Ormož' },
  { vrednost: 'rogaska-slatina', ime: 'CPU Rogaška Slatina' },
  { vrednost: 'slovenske-konjice', ime: 'CPU Slovenske Konjice' },
]

function Kontakt() {
  // Strežnika ni. Prej je obrazec poslal podatke na kontakt.html, ki se je znova naložil s
  // praznim obrazcem; v React aplikaciji bi to vodilo na neobstoječo stran, zato ponovno
  // nalaganje posnemamo: preprečimo pošiljanje in obrazec izpraznimo. Brskalnik pred tem
  // preveri polja (required, type, pattern ...), zato se funkcija pokliče samo za veljaven obrazec.
  function poslji(dogodek) {
    dogodek.preventDefault()
    dogodek.target.reset()
  }

  return (
    <main id="vsebina" className="vsebnik vsebina">
      <title>Kontakt | Center ponovne uporabe (CPU)</title>
      <meta name="description" content="Kontaktni podatki Centra ponovne uporabe in obrazec za vprašanja o oddaji, nakupu, popravljalnici Repair Café in sodelovanju." />

      <h1>Kontakt</h1>

      <div className="kontakt-postavitev">
        <section id="podatki" className="kartica kontakt-podatki">
          <h2>Kontaktni podatki</h2>
          <address>
            <strong>CPU d.o.o., so.p.</strong> (sedež podjetja)<br />
            Vrazova 9<br />
            2270 Ormož<br />
            Telefon: <a href="tel:+38631706482">031 706 482</a><br />
            E-pošta: <a href="mailto:ormoz@cpu-reuse.com">ormoz@cpu-reuse.com</a><br />
            Splet: <a href="https://www.cpu-reuse.com/">www.cpu-reuse.com</a>
          </address>
          <p>
            Telefonske številke posameznih centrov so v tabeli na strani{' '}
            <Link to="/informacije#enote">Praktične informacije</Link>.
          </p>
        </section>

        <section id="obrazec" className="obrazec-sklop">
          <h2>Pošlji nam sporočilo</h2>
          <p>Polja, označena z zvezdico (*), so obvezna.</p>

          {/* method="post": podatki ne smejo biti vidni v URL-ju; v pravi rešitvi bi jih obdelal strežniški skript */}
          <form className="obrazec" method="post" onSubmit={poslji}>
            <fieldset>
              <legend>Tvoji podatki</legend>
              <div className="polje">
                <label htmlFor="ime">Ime in priimek *</label>
                <input type="text" id="ime" name="ime" required minLength="2" maxLength="80" autoComplete="name" />
              </div>
              <div className="polje">
                <label htmlFor="email">E-poštni naslov *</label>
                <input type="email" id="email" name="email" required maxLength="120" autoComplete="email" placeholder="ime@primer.si" />
              </div>
              <div className="polje">
                <label htmlFor="telefon">Telefon (neobvezno)</label>
                <input type="tel" id="telefon" name="telefon" pattern="[0-9+ ]{9,15}" title="Vnesi od 9 do 15 števk; dovoljena sta tudi presledek in znak +." autoComplete="tel" />
              </div>
            </fieldset>

            <fieldset>
              <legend>Razlog za stik *</legend>
              {razlogi.map((razlog, i) => (
                <div className="izbira" key={razlog.id}>
                  {/* required na prvem gumbu velja za celo skupino z istim name */}
                  <input type="radio" id={razlog.id} name="razlog" value={razlog.vrednost} required={i === 0} />
                  <label htmlFor={razlog.id}>{razlog.oznaka}</label>
                </div>
              ))}
              <div className="polje">
                <label htmlFor="center">Na kateri center se sporočilo nanaša?</label>
                <select id="center" name="center">
                  {centri.map((center) => (
                    <option key={center.vrednost} value={center.vrednost}>{center.ime}</option>
                  ))}
                </select>
              </div>
            </fieldset>

            <fieldset>
              <legend>Sporočilo</legend>
              <div className="polje">
                <label htmlFor="sporocilo">Tvoje sporočilo *</label>
                <textarea id="sporocilo" name="sporocilo" rows="6" required minLength="10" maxLength="1000"></textarea>
              </div>
              <div className="izbira">
                <input type="checkbox" id="soglasje" name="soglasje" value="da" required />
                <label htmlFor="soglasje">Strinjam se, da se moji podatki uporabijo samo za odgovor na to sporočilo. *</label>
              </div>
            </fieldset>

            <div className="obrazec__gumbi">
              <button className="gumb" type="submit">Pošlji sporočilo</button>
              <button className="gumb gumb--sekundarni" type="reset">Počisti obrazec</button>
            </div>
          </form>
        </section>
      </div>
    </main>
  )
}

export default Kontakt
