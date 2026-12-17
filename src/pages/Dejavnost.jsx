import { Link } from 'react-router-dom'
import TerminKartica from '../components/TerminKartica.jsx'
import termini from '../podatki/termini.js'
import slikaPopravljalnica from '../assets/slike/cpu-popravljalnica.jpg'
import '../css/dejavnost.css'

function Dejavnost() {
  return (
    <main id="vsebina" className="vsebnik vsebina">
      <title>Dejavnost | Center ponovne uporabe (CPU)</title>
      <meta name="description" content="Kako deluje Center ponovne uporabe: pot izdelka od oddaje do nove uporabe, popravljalnica Repair Café in socialno podjetništvo." />

      <h1>Kaj počne Center ponovne uporabe</h1>
      <p className="uvod">
        Center ponovne uporabe izdelkom, ki jih ljudje ne potrebujejo več, poišče novega lastnika ali pa iz njih
        naredi nov izdelek. Pri tem sledi načelu, da je najboljši odpadek tisti, ki sploh ne nastane.
      </p>

      <section id="pot-izdelka" className="sklop">
        <h2>Pot izdelka od oddaje do nove uporabe</h2>
        <ol className="koraki">
          <li><strong>Zbiranje in razvrščanje:</strong> obiskovalci v center prinesejo še uporabne izdelke, zaposleni jih razvrstijo.</li>
          <li><strong>Pregled in obnova:</strong> izdelke očistijo, preverijo njihovo delovanje in jih po potrebi popravijo.</li>
          <li><strong>Preoblikovanje (<span lang="en">upcycling</span>):</strong> iz materialov, ki jih ni mogoče prodati takšnih, kot so, nastanejo novi izdelki, na primer torbe, nahrbtniki in nakit.</li>
          <li><strong>Prodaja:</strong> izdelki so po simboličnih cenah naprodaj v zelenih trgovinah ob centrih in v spletni trgovini.</li>
          <li><strong>Ozaveščanje:</strong> CPU o ponovni uporabi in krožnem gospodarstvu izobražuje šole, podjetja in širšo javnost.</li>
        </ol>
      </section>

      <section id="kaj-sprejemajo" className="sklop kartica">
        <h2>Katere izdelke lahko prineseš</h2>
        <p>Centri sprejemajo dobro ohranjene in še uporabne izdelke, na primer:</p>
        <ul className="kljukice">
          <li>manjše kose pohištva in opremo za dom,</li>
          <li>gospodinjske aparate in računalniško opremo,</li>
          <li>oblačila in drug tekstil,</li>
          <li>knjige in igrače,</li>
          <li>kolesa in športno opremo.</li>
        </ul>
        <p>
          Vsak center ima nekoliko drugačna pravila, zato pred obiskom preveri{' '}
          <Link to="/informacije#enote">podatke o posameznem centru</Link>.
        </p>
      </section>

      <section id="repair-cafe" className="sklop slika-besedilo">
        <figure className="slika-besedilo__slika">
          <img src={slikaPopravljalnica} alt="Popravljalec v majici z napisom Repair Café in obiskovalec skupaj popravljata razstavljen električni aparat, na mizi sta spajkalnik in izvijač." width="960" height="640" />
          <figcaption>Popravljanje električnega aparata na srečanju Repair Café v Trierju (Nemčija): obiskovalec popravlja sam, popravljalec mu pomaga. <small>Fotografija: RaMa2016, <a href="https://commons.wikimedia.org/wiki/File:Repair_Caf%C3%A9_Trier_Reparatur.jpg">Wikimedia Commons</a>, licenca <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.sl">CC BY-SA 4.0</a>.</small></figcaption>
        </figure>
        <div className="slika-besedilo__besedilo">
          <h2>Repair Café: popravimo skupaj</h2>
          <p>
            <span lang="en">Repair Café</span> je srečanje, na katerega prineseš pokvarjen izdelek, na primer
            manjši gospodinjski aparat, oblačilo ali kolo. Izkušeni popravljalci ti pomagajo ugotoviti, kaj je narobe,
            in ga skupaj z njimi poskusiš popraviti. Tako izdelek ne konča med odpadki, ti pa se naučiš nekaj novega.
          </p>
          <p className="poudarek">
            V Centru ponovne uporabe Slovenske Konjice popravljalnica poteka{' '}
            <strong>vsak zadnji petek v mesecu</strong>. V CPU Ormož deluje tudi stalna popravljalnica oblačil
            in tekstila.
          </p>
        </div>
      </section>

      <section id="prihajajoci-termini" className="sklop">
        <h2>Prihajajoči termini Repair Café</h2>
        <p>
          Število mest je omejeno, zato pred obiskom pokliči CPU Slovenske Konjice na{' '}
          <a href="tel:+38631608556">031 608 556</a>. Podatki o prostih mestih so informativni.
        </p>
        {/* za vsak objekt v polju termini izrišemo eno kartico (prej js/termini.js) */}
        <div className="termini" id="termini">
          {termini.map((termin) => (
            <TerminKartica key={termin.datum} termin={termin} />
          ))}
        </div>
      </section>

      <section id="socialno-podjetje" className="sklop">
        <h2>Socialno podjetje</h2>
        <p>
          CPU d.o.o. je registrirano kot socialno podjetje. To pomeni, da poleg ekonomskih zasleduje tudi
          družbene in okoljske cilje. Vsaj tretjino zaposlenih predstavljajo ljudje iz ranljivih skupin,
          pri delu pa občasno sodelujejo tudi prostovoljci.
        </p>
        <figure className="citat">
          <blockquote cite="https://www.cpu-reuse.com/cpu/kaj-je-cpu">
            <p>Uporabljati samo tisto, kar že obstaja.</p>
          </blockquote>
          <figcaption>poslanstvo Centra ponovne uporabe</figcaption>
        </figure>
      </section>

      <section id="viri" className="sklop">
        <h2>Dodatne informacije</h2>
        <p>Več o delovanju centra lahko preveriš neposredno pri organizatorju:</p>
        <ul className="povezave">
          <li><a href="https://www.cpu-reuse.com/cpu/kaj-je-cpu">Kaj je CPU</a> (uradna stran)</li>
          <li><a href="https://www.cpu-reuse.com/cpu/centri-ponovne-uporabe/cpu-slovenske-konjice-zbirni-center-cero">CPU Slovenske Konjice in Repair Café</a> (uradna stran)</li>
          <li><a href="https://www.facebook.com/CenterPonovneUporabe">Center ponovne uporabe na Facebooku</a> (obvestila o dogodkih)</li>
        </ul>
      </section>
    </main>
  )
}

export default Dejavnost
