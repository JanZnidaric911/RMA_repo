import locilo from '../assets/slike/locilo.svg'

function Noga() {
  return (
    <footer className="noga">
      <div className="vsebnik">
        <img src={locilo} alt="" width="240" height="24" />
        <p>
          Šolski projekt za predmet RMA, izdelal Jan Žnidarič, 2026. Podatki so povzeti po uradni spletni strani{' '}
          <a href="https://www.cpu-reuse.com/">cpu-reuse.com</a>.
        </p>
      </div>
    </footer>
  )
}

export default Noga
