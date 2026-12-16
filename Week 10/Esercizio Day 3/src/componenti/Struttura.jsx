import { Container } from 'react-bootstrap'
import { Outlet } from 'react-router'
import MyNav from './MyNav'
import MyFooter from './MyFooter'

const Struttura = () => (
  <>
    <MyNav />

    <Container fluid as="main" className="px-4">
      {/* qui compare la pagina della rotta attiva */}
      <Outlet />
    </Container>

    <MyFooter />
  </>
)

export default Struttura
