import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Glava from './Glava.jsx'
import Noga from './Noga.jsx'

// Skupna postavitev vseh strani: povezava za preskok, glava, vsebina strani in noga.
function Postavitev() {
  const { pathname, hash } = useLocation()

  // Pri prehodu na drugo stran brskalnik ne pomakne strani sam (ni novega nalaganja),
  // zato to naredimo tu: na element iz #sidra (npr. /informacije#enote) ali na vrh.
  useEffect(() => {
    if (hash) {
      const element = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (element) {
        element.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <a className="preskok" href="#vsebina">Preskoči na vsebino</a>
      <Glava />
      <Outlet />
      <Noga />
    </>
  )
}

export default Postavitev
