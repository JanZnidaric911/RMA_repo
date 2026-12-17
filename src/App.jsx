import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Postavitev from './components/Postavitev.jsx'
import Predstavitev from './pages/Predstavitev.jsx'
import Dejavnost from './pages/Dejavnost.jsx'
import Informacije from './pages/Informacije.jsx'
import Kontakt from './pages/Kontakt.jsx'

// Vsaka nekdanja HTML-datoteka je zdaj svoja pot (route):
// index.html -> /, dejavnost.html -> /dejavnost, informacije.html -> /informacije, kontakt.html -> /kontakt
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Postavitev />}>
          <Route index element={<Predstavitev />} />
          <Route path="dejavnost" element={<Dejavnost />} />
          <Route path="informacije" element={<Informacije />} />
          <Route path="kontakt" element={<Kontakt />} />
          <Route path="*" element={<Predstavitev />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
