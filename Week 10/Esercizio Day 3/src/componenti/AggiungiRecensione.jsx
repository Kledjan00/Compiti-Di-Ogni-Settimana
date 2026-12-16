import { Component } from 'react'
import { Button, Form } from 'react-bootstrap'
import { API_TOKEN, COMMENTS_URL } from '../configurazione'
import AvvisoErrore from './AvvisoErrore'

class AggiungiRecensione extends Component {
  state = {
    testo: '',
    voto: '1',
    isSending: false,
    errore: null,
  }

  cambiaTesto = (e) => {
    this.setState({ testo: e.target.value })
  }

  cambiaVoto = (e) => {
    this.setState({ voto: e.target.value })
  }

  inviaRecensione = async (e) => {
    e.preventDefault()
    this.setState({ isSending: true, errore: null })

    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${API_TOKEN}`,
        },
        body: JSON.stringify({
          comment: this.state.testo,
          rate: Number(this.state.voto),
          elementId: this.props.movieId,
        }),
      })
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      this.setState({ testo: '', voto: '1' })
      this.props.onCommentAdded()
    } catch (error) {
      this.setState({ errore: error.message })
    } finally {
      this.setState({ isSending: false })
    }
  }

  render() {
    return (
      <Form onSubmit={this.inviaRecensione}>
        <Form.Group className="mb-2">
          <Form.Label>Recensione</Form.Label>
          <Form.Control value={this.state.testo} onChange={this.cambiaTesto} required />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Voto</Form.Label>
          <Form.Select value={this.state.voto} onChange={this.cambiaVoto}>
            {['1', '2', '3', '4', '5'].map((voto) => (
              <option key={voto}>{voto}</option>
            ))}
          </Form.Select>
        </Form.Group>

        <Button type="submit" variant="danger" disabled={this.state.isSending}>
          Invia
        </Button>

        {this.state.errore && <AvvisoErrore message={this.state.errore} />}
      </Form>
    )
  }
}

export default AggiungiRecensione
