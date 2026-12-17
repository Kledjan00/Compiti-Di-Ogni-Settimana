import { Container } from 'react-bootstrap'
import { Route, Routes } from 'react-router'
import BarraNavigazione from './componenti/BarraNavigazione'
import Home from './pagine/Home'
import Dettaglio from './pagine/Dettaglio'

const App = () => (
  <>
    <BarraNavigazione />
    <Container className="my-4">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/libro/:id" element={<Dettaglio />} />
      </Routes>
    </Container>
  </>
)

export default App
