import { Component } from 'react'
import { Card } from 'react-bootstrap'
import AreaRecensioni from './AreaRecensioni'

class SingoloLibro extends Component {
  state = {
    selected: false,
  }

  cambiaSelezione = () => {
    this.setState({ selected: !this.state.selected })
  }

  render() {
    const { book } = this.props

    return (
      <Card className={this.state.selected ? 'libro-card libro-selezionato h-100' : 'libro-card h-100'}>
        {/* il click per selezionare è solo su copertina e titolo: così scrivere nel form non deseleziona il libro */}
        <div className="libro-cliccabile" onClick={this.cambiaSelezione}>
          <Card.Img variant="top" className="copertina" src={book.img} alt={book.title} />
          <Card.Body>
            <Card.Title className="fs-6">{book.title}</Card.Title>
            <Card.Text>{book.price} €</Card.Text>
          </Card.Body>
        </div>

        {/* le recensioni compaiono solo se il libro è selezionato: AreaRecensioni nasce (e carica i dati) a quel punto */}
        {this.state.selected && (
          <Card.Body className="border-top">
            <AreaRecensioni asin={book.asin} />
          </Card.Body>
        )}
      </Card>
    )
  }
}

export default SingoloLibro
