import { useState } from 'react'
import { Button, Form } from 'react-bootstrap'
import { API_TOKEN, COMMENTS_URL } from '../configurazione'
import AvvisoErrore from './AvvisoErrore'

const AggiungiRecensione = ({ bookId, onCommentAdded }) => {
  const [testo, setTesto] = useState('')
  const [voto, setVoto] = useState('1')
  const [errore, setErrore] = useState(null)

  const inviaRecensione = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${API_TOKEN}`,
        },
        body: JSON.stringify({
          comment: testo,
          rate: Number(voto),
          // l'id è quello del libro selezionato in questo momento
          elementId: bookId,
        }),
      })
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      setTesto('')
      setVoto('1')
      setErrore(null)
      onCommentAdded()
    } catch (error) {
      setErrore(error.message)
    }
  }

  return (
    <Form onSubmit={inviaRecensione}>
      <Form.Group className="mb-2" controlId="testoRecensione">
        <Form.Label>Recensione</Form.Label>
        <Form.Control value={testo} onChange={(e) => setTesto(e.target.value)} required />
      </Form.Group>

      <Form.Group className="mb-2" controlId="votoRecensione">
        <Form.Label>Valutazione</Form.Label>
        <Form.Select value={voto} onChange={(e) => setVoto(e.target.value)}>
          {['1', '2', '3', '4', '5'].map((numero) => (
            <option key={numero}>{numero}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Button type="submit">Invia</Button>

      {errore && <AvvisoErrore message={errore} />}
    </Form>
  )
}

export default AggiungiRecensione
