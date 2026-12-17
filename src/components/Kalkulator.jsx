import { useState } from 'react'

// 12.5 -> "12,50 €"
function vEvre(znesek) {
  return znesek.toLocaleString('sl-SI', { style: 'currency', currency: 'EUR' })
}

// Kalkulator prihranka pri nakupu rabljenega izdelka (prej js/kalkulator.js).
// Vhod: cena novega izdelka in cena rabljenega izdelka v CPU.
// Izhod: prihranek v evrih in v odstotkih.
function Kalkulator() {
  const [cenaNov, setCenaNov] = useState('')
  const [cenaRabljen, setCenaRabljen] = useState('')
  const [rezultat, setRezultat] = useState({ besedilo: '', vrsta: '' })

  function izracunaj(dogodek) {
    dogodek.preventDefault()  // stran se ne osveži, rezultat izpišemo kar tu

    const nov = Number(cenaNov)
    const rabljen = Number(cenaRabljen)

    if (nov <= 0) {
      setRezultat({ besedilo: 'Cena novega izdelka mora biti večja od 0 €.', vrsta: 'napaka' })
      return
    }

    if (rabljen > nov) {
      setRezultat({ besedilo: 'Rabljen izdelek je dražji od novega, zato pri tem nakupu ne prihraniš.', vrsta: 'napaka' })
      return
    }

    const prihranek = nov - rabljen
    const odstotek = Math.round((prihranek / nov) * 100)

    setRezultat({
      besedilo: 'Prihraniš ' + vEvre(prihranek) + ' (' + odstotek + ' % cene novega izdelka).',
      vrsta: 'uspeh',
    })
  }

  // Ob kliku na "Počisti" pobrišemo polji in rezultat.
  function pocisti() {
    setCenaNov('')
    setCenaRabljen('')
    setRezultat({ besedilo: '', vrsta: '' })
  }

  const razredRezultata = rezultat.vrsta ? 'rezultat rezultat--' + rezultat.vrsta : 'rezultat'

  return (
    <form className="kalkulator" id="kalkulator" onSubmit={izracunaj} onReset={pocisti}>
      <div className="kalkulator__polja">
        <div className="polje">
          <label htmlFor="cena-nov">Cena novega izdelka (€)</label>
          <input type="number" id="cena-nov" name="cena-nov" min="0.01" step="0.01" required inputMode="decimal" placeholder="npr. 120"
            value={cenaNov} onChange={(e) => setCenaNov(e.target.value)} />
        </div>
        <div className="polje">
          <label htmlFor="cena-rabljen">Cena rabljenega izdelka v CPU (€)</label>
          <input type="number" id="cena-rabljen" name="cena-rabljen" min="0" step="0.01" required inputMode="decimal" placeholder="npr. 35"
            value={cenaRabljen} onChange={(e) => setCenaRabljen(e.target.value)} />
        </div>
      </div>
      <div className="kalkulator__gumbi">
        <button className="gumb" type="submit">Izračunaj</button>
        <button className="gumb gumb--sekundarni" type="reset">Počisti</button>
      </div>
      {/* aria-live poskrbi, da rezultat prebere tudi bralnik zaslona */}
      <output className={razredRezultata} id="rezultat" htmlFor="cena-nov cena-rabljen" aria-live="polite">
        {rezultat.besedilo}
      </output>
    </form>
  )
}

export default Kalkulator
