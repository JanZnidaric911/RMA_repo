import { Link } from 'react-router-dom'
import Pozdrav from '../components/Pozdrav.jsx'
import slikaTrgovina from '../assets/slike/cpu-trgovina.jpg'
import '../css/index.css'

function Predstavitev() {
  return (
    <main id="vsebina">
      <title>Center ponovne uporabe (CPU) | Predstavitev</title>
      <meta name="description" content="Center ponovne uporabe (CPU) je slovensko socialno podjetje, ki zbira še uporabne izdelke, jih popravi in jim podaljša življenjsko dobo." />

      <section className="junak" aria-labelledby="naslov-strani">
        <div className="vsebnik">
          <Pozdrav />
          <h1 id="naslov-strani">Center ponovne uporabe (CPU)</h1>
          <p className="junak__geslo">Uporabljamo samo tisto, kar že obstaja.</p>
          <p className="junak__opis">
            Prinesi izdelke, ki jih ne potrebuješ več, mi pa jim poiščemo novega lastnika.
          </p>
          <p className="junak__gumbi">
            <Link className="gumb" to="/informacije#enote">Poišči najbližji center</Link>
            <Link className="gumb gumb--obroba" to="/dejavnost">Kako deluje</Link>
          </p>
        </div>
      </section>

      <div className="vsebnik vsebina">
        <section id="kdo-smo" className="predstavitev sklop">
          <div className="predstavitev__besedilo">
            <h2>Kdo smo</h2>
            <p>
              <strong>Center ponovne uporabe</strong> (krajše <abbr title="Center ponovne uporabe">CPU</abbr>)
              je socialno podjetje s sedežem v Ormožu in enotami po Sloveniji. Zbira še uporabne izdelke, ki bi
              sicer končali med kosovnimi odpadki, jih pregleda, očisti, po potrebi popravi ali preoblikuje in
              nato po dostopnih cenah ponovno ponudi kupcem.
            </p>
          </div>
          <figure className="predstavitev__slika">
            <img src={slikaTrgovina} alt="Trgovina z rabljenimi izdelki: na policah in obešalnikih so oblačila, obutev, torbe in posoda, med njimi se sprehajajo kupci." width="960" height="540" />
            <figcaption>Tako je videti trgovina z rabljenimi izdelki: naprodaj so oblačila, obutev in oprema za dom. <small>Fotografija: Brensle, <a href="https://commons.wikimedia.org/wiki/File:Loppesupermarked_Kirppis.jpg">Wikimedia Commons</a>, licenca <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.sl">CC BY-SA 4.0</a>.</small></figcaption>
          </figure>
        </section>

        <div className="kartice">
          <section id="komu" className="kartica">
            <h2>Komu je namenjen</h2>
            <p>Center ponovne uporabe je odprt za vse, posebej pa bo koristil:</p>
            <ul>
              <li><strong>gospodinjstvom</strong>, ki se želijo znebiti pohištva, oblačil, knjig ali igrač, ki so še uporabni;</li>
              <li><strong>kupcem</strong>, ki iščejo cenovno ugodne rabljene izdelke ali unikatne izdelke iz predelanih materialov;</li>
              <li><strong>vsem, ki radi popravljajo</strong>, in tistim, ki bi se tega radi naučili (Repair Café);</li>
              <li><strong>šolam, podjetjem in občinam</strong>, ki želijo sodelovati pri projektih krožnega gospodarstva.</li>
            </ul>
          </section>

          <section id="zakaj" className="kartica">
            <h2>Zakaj ponovna uporaba</h2>
            <p>
              Vsak izdelek, ki ga ponovno uporabimo, pomeni manj odpadkov in manj novih surovin. CPU s svojim delom:
            </p>
            <ul>
              <li>preprečuje nastajanje odpadkov in podaljšuje življenjsko dobo izdelkov,</li>
              <li>varčuje z naravnimi viri in zmanjšuje izpuste,</li>
              <li>ustvarja zelena delovna mesta, tudi za ljudi iz ranljivih skupin.</li>
            </ul>
          </section>

          <section id="vec" className="kartica">
            <h2>Kje najdeš več</h2>
            <p>
              Na strani <Link to="/dejavnost">Dejavnost</Link> preberi, kaj se zgodi z oddanimi izdelki in kako poteka
              Repair Café. Delovni čas in naslove vseh centrov najdeš med{' '}
              <Link to="/informacije">praktičnimi informacijami</Link>, vprašanje pa nam lahko pošlješ prek{' '}
              <Link to="/kontakt">kontaktnega obrazca</Link>.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}

export default Predstavitev
