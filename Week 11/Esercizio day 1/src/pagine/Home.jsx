import { useState } from 'react'
import { Form } from 'react-bootstrap'
import Offerta from '../componenti/Offerta'
import { URL_OFFERTE } from '../configurazione'

const Home = () => {
  const [testo, setTesto] = useState('')
  const [offerte, setOfferte] = useState([])

  // si cerca premendo Invio
  const cercaOfferte = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(`${URL_OFFERTE}?search=${encodeURIComponent(testo)}&limit=20`)
      const risultato = await response.json()
      setOfferte(risultato.data)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <h1 className="mb-3">Cerca un lavoro da remoto</h1>
      <Form onSubmit={cercaOfferte}>
        <Form.Control type="search" className="mb-3" value={testo} onChange={(e) => setTesto(e.target.value)} />
      </Form>
      {offerte.map((offerta) => (
        <Offerta key={offerta._id} offerta={offerta} />
      ))}
    </>
  )
}

export default Home
