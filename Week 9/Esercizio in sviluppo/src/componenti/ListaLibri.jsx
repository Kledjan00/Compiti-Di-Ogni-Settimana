import { Component } from 'react'
import { Button, Col, Form, Row } from 'react-bootstrap'
import SingoloLibro from './SingoloLibro'

class ListaLibri extends Component {
  state = {
    ricerca: '',
    prezzoMassimo: '',
    ordine: 'titolo',
  }

  // input controllato: il valore sta nello state e si aggiorna a ogni lettera
  cambiaRicerca = (e) => {
    this.setState({ ricerca: e.target.value })
  }

  cambiaPrezzo = (e) => {
    this.setState({ prezzoMassimo: e.target.value })
  }

  render() {
    const { ricerca, prezzoMassimo, ordine } = this.state

    // tengo i libri che hanno nel titolo quello che ho scritto e che non superano il prezzo scelto
    const libriTrovati = this.props.books.filter((libro) => {
      const titoloGiusto = libro.title.toLowerCase().includes(ricerca.toLowerCase())
      // con "Tutti" il valore è vuoto e vanno bene tutti i prezzi
      const prezzoGiusto = prezzoMassimo === '' || libro.price <= Number(prezzoMassimo)
      return titoloGiusto && prezzoGiusto
    })

    // filter ha creato un array nuovo, quindi sort non modifica quello originale
    libriTrovati.sort((a, b) => {
      if (ordine === 'prezzo-crescente') return a.price - b.price
      if (ordine === 'prezzo-decrescente') return b.price - a.price
      return a.title.localeCompare(b.title)
    })

    return (
      <>
        <Row className="g-2 mb-3">
          <Col md={8}>
            <Form.Group controlId="ricerca">
              <Form.Label>Cerca un libro</Form.Label>
              <Form.Control
                type="search"
                placeholder="Scrivi il titolo..."
                value={ricerca}
                onChange={this.cambiaRicerca}
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group controlId="prezzo">
              <Form.Label>Prezzo massimo</Form.Label>
              <Form.Select value={prezzoMassimo} onChange={this.cambiaPrezzo}>
                <option value="">Tutti</option>
                <option value="10">Fino a 10 €</option>
                <option value="15">Fino a 15 €</option>
                <option value="20">Fino a 20 €</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        {/* il bottone dell'ordine scelto è pieno, gli altri solo col bordo */}
        <div className="mb-3">
          <Button
            className="me-2 mb-2"
            variant={ordine === 'titolo' ? 'dark' : 'outline-dark'}
            onClick={() => this.setState({ ordine: 'titolo' })}
          >
            Titolo
          </Button>
          <Button
            className="me-2 mb-2"
            variant={ordine === 'prezzo-crescente' ? 'dark' : 'outline-dark'}
            onClick={() => this.setState({ ordine: 'prezzo-crescente' })}
          >
            Prezzo crescente
          </Button>
          <Button
            className="mb-2"
            variant={ordine === 'prezzo-decrescente' ? 'dark' : 'outline-dark'}
            onClick={() => this.setState({ ordine: 'prezzo-decrescente' })}
          >
            Prezzo decrescente
          </Button>
        </div>

        <Row className="g-3">
          {libriTrovati.map((libro) => (
            <Col xs={12} sm={6} md={4} lg={3} key={libro.asin}>
              <SingoloLibro book={libro} />
            </Col>
          ))}
        </Row>
      </>
    )
  }
}

export default ListaLibri
