import { Container, Navbar } from 'react-bootstrap'
import { Link } from 'react-router'

const BarraNavigazione = () => (
  <Navbar bg="dark" data-bs-theme="dark">
    <Container>
      <Navbar.Brand as={Link} to="/">La mia libreria</Navbar.Brand>
    </Container>
  </Navbar>
)

export default BarraNavigazione
