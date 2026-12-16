import { useState } from 'react'
import { Container, Form, Nav, Navbar } from 'react-bootstrap'
import { FaBell, FaSearch, FaUser } from 'react-icons/fa'
import { Link, NavLink, useNavigate } from 'react-router'

// è diventata una funzione perché useNavigate è un hook: nelle classi non si può usare
const MyNav = () => {
  const [testo, setTesto] = useState('')
  const navigate = useNavigate()

  const inviaRicerca = (e) => {
    e.preventDefault()
    const ricerca = testo.trim()
    // la ricerca finisce nell'indirizzo: la Home la legge da lì
    navigate(ricerca ? `/?q=${encodeURIComponent(ricerca)}` : '/')
  }

  return (
    <Navbar expand="lg" className="my-navbar">
      <Container fluid className="px-4">
        <Navbar.Brand as={Link} to="/" className="brand">
          NETFLIX
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            {/* NavLink aggiunge da solo la classe active alla pagina aperta */}
            <Nav.Link as={NavLink} to="/" end>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/tv-shows">
              TV Shows
            </Nav.Link>
            <Nav.Link as={NavLink} to="/movies">
              Movies
            </Nav.Link>
            {/* questi due restano solo grafici */}
            <Nav.Link href="#">Recently Added</Nav.Link>
            <Nav.Link href="#">My List</Nav.Link>
          </Nav>

          <Form className="nav-search" onSubmit={inviaRicerca}>
            <FaSearch />
            <Form.Control
              type="search"
              size="sm"
              placeholder="Cerca e premi Invio"
              aria-label="Cerca un film"
              value={testo}
              onChange={(e) => setTesto(e.target.value)}
            />
          </Form>

          {/* icone finte */}
          <span className="nav-icon">KIDS</span>
          <span className="nav-icon">
            <FaBell />
          </span>
          <span className="nav-icon">
            <FaUser />
          </span>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MyNav
