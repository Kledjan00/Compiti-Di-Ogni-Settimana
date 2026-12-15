import { Container } from 'react-bootstrap'
import { Route, Routes } from 'react-router'
import BarraNavigazione from './componenti/BarraNavigazione'
import Home from './pagine/Home'
import Azienda from './pagine/Azienda'
import Preferiti from './pagine/Preferiti'

const App = () => (
  <>
    <BarraNavigazione />
    <Container className="my-4">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/company/:company" element={<Azienda />} />
        <Route path="/preferiti" element={<Preferiti />} />
      </Routes>
    </Container>
  </>
)

export default App
