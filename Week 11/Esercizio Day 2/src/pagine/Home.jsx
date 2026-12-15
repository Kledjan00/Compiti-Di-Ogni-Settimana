import { useState } from 'react'
import { Alert, Form, Spinner } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import Offerta from '../componenti/Offerta'
import { cercaOfferte } from '../redux/risultatiSlice'

const Home = () => {
  const dispatch = useDispatch()
  // il testo scritto nella barra serve solo qui, quindi resta stato locale
  const [testo, setTesto] = useState('')
  // i risultati della ricerca invece arrivano dallo store
  const { items, isLoading, errore } = useSelector((state) => state.risultati)

  // si cerca premendo Invio
  const inviaRicerca = (e) => {
    e.preventDefault()
    dispatch(cercaOfferte(testo))
  }

  return (
    <>
      <h1 className="mb-3">Cerca un lavoro da remoto</h1>
      <Form onSubmit={inviaRicerca}>
        <Form.Control type="search" className="mb-3" value={testo} onChange={(e) => setTesto(e.target.value)} />
      </Form>
      {isLoading && <Spinner animation="border" role="status" />}
      {errore && <Alert variant="danger">Errore nel caricamento: {errore}</Alert>}
      {items.map((offerta) => (
        <Offerta key={offerta._id} offerta={offerta} />
      ))}
    </>
  )
}

export default Home
