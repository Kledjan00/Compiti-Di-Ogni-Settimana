import { Container, Nav, Navbar } from 'react-bootstrap'

const BarraNavigazione = () => (
  <Navbar expand="md" bg="dark" data-bs-theme="dark">
    <Container>
      <Navbar.Brand href="#">EpiBooks</Navbar.Brand>
      <Navbar.Toggle aria-controls="menu" />
      <Navbar.Collapse id="menu">
        <Nav className="me-auto">
          <Nav.Link href="#">Home</Nav.Link>
          <Nav.Link href="#">About</Nav.Link>
          <Nav.Link href="#">Browse</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
)

export default BarraNavigazione
