import { Container, Form, Navbar } from 'react-bootstrap'

// non ha stato: il testo cercato sta in App, così può filtrare i libri
const BarraNavigazione = ({ ricerca, onCerca }) => (
  <Navbar bg="dark" data-bs-theme="dark">
    <Container>
      <Navbar.Brand>EpiBooks</Navbar.Brand>
      <Form onSubmit={(e) => e.preventDefault()}>
        <Form.Control
          type="search"
          placeholder="Cerca un titolo"
          aria-label="Cerca un libro"
          value={ricerca}
          onChange={(e) => onCerca(e.target.value)}
        />
      </Form>
    </Container>
  </Navbar>
)

export default BarraNavigazione
