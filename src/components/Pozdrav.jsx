import { useEffect, useState } from 'react'

// Vrne pozdrav glede na uro (0–23).
export function izberiPozdrav(ura) {
  if (ura < 12) {
    return 'Dobro jutro'
  } else if (ura < 18) {
    return 'Dober dan'
  } else {
    return 'Dober večer'
  }
}

// Število dopolni z ničlo spredaj: 7 -> "07".
function dveMesti(stevilo) {
  return String(stevilo).padStart(2, '0')
}

function besediloPozdrava(zdaj) {
  const ura = zdaj.getHours()
  const cas = dveMesti(ura) + ':' + dveMesti(zdaj.getMinutes()) + ':' + dveMesti(zdaj.getSeconds())
  return izberiPozdrav(ura) + ' - ' + cas
}

// Pozdrav z uro, ki se posodobi vsako sekundo (prej js/pozdrav.js).
function Pozdrav() {
  // začetna vrednost se izračuna takoj, da besedilo ni eno sekundo prazno
  const [zdaj, setZdaj] = useState(() => new Date())

  useEffect(() => {
    const interval = setInterval(() => setZdaj(new Date()), 1000)  // vsakih 1000 ms
    return () => clearInterval(interval)  // ob odhodu s strani ustavimo uro
  }, [])

  return <p className="pozdrav" id="pozdrav">{besediloPozdrava(zdaj)}</p>
}

export default Pozdrav
