import { Container, Nav, Navbar } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import { Link, NavLink } from 'react-router'

const BarraNavigazione = () => {
  const quanti = useSelector((state) => state.preferiti.content.length)

  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">Remote Jobs</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={NavLink} to="/">Cerca</Nav.Link>
          <Nav.Link as={NavLink} to="/preferiti">Preferiti ({quanti})</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default BarraNavigazione
