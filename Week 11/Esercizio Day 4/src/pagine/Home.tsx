import { useState, type ChangeEvent, type SubmitEvent } from 'react'
import { Alert, Form, Spinner } from 'react-bootstrap'
import SchedaLibro from '../componenti/SchedaLibro'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { cercaLibri } from '../redux/risultatiSlice'

const Home = () => {
  const dispatch = useAppDispatch()
  // il testo scritto serve solo qui, TypeScript capisce da solo che è una stringa
  const [testo, setTesto] = useState('')
  // i risultati stanno nello store, così restano quando torno indietro dal dettaglio
  const { items, isLoading, errore } = useAppSelector((state) => state.risultati)

  const cambiaTesto = (e: ChangeEvent<HTMLInputElement>) => {
    setTesto(e.target.value)
  }

  // si cerca premendo Invio
  const inviaRicerca = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (testo.trim() !== '') {
      dispatch(cercaLibri(testo.trim()))
    }
  }

  return (
    <>
      <h1 className="mb-3">Cerca un libro</h1>
      <Form onSubmit={inviaRicerca}>
        <Form.Control
          type="search"
          className="mb-3"
          aria-label="Titolo o autore"
          placeholder="Titolo o autore, poi premi Invio"
          value={testo}
          onChange={cambiaTesto}
        />
      </Form>
      {isLoading && <Spinner animation="border" role="status" />}
      {errore && <Alert variant="danger">Errore nel caricamento: {errore}</Alert>}
      {items.map((libro) => (
        <SchedaLibro key={libro.key} libro={libro} />
      ))}
    </>
  )
}

export default Home
