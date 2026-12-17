import { Link, NavLink } from 'react-router-dom'

// Glava z navigacijo je enaka na vseh straneh.
// NavLink trenutni strani sam doda aria-current="page", zato CSS deluje kot prej.
function Glava() {
  return (
    <header className="glava">
      <div className="vsebnik">
        <p className="logotip"><Link to="/">Center ponovne uporabe</Link></p>
        <nav className="navigacija" aria-label="Glavna navigacija">
          <ul>
            <li><NavLink to="/" end>Predstavitev</NavLink></li>
            <li><NavLink to="/dejavnost">Dejavnost</NavLink></li>
            <li><NavLink to="/informacije">Praktične informacije</NavLink></li>
            <li><NavLink to="/kontakt">Kontakt</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Glava
