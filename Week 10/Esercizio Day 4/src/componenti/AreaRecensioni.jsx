import { useEffect, useState } from 'react'
import { API_TOKEN, COMMENTS_URL } from '../configurazione'
import AggiungiRecensione from './AggiungiRecensione'
import ListaRecensioni from './ListaRecensioni'
import AvvisoErrore from './AvvisoErrore'

const AreaRecensioni = ({ bookId }) => {
  const [comments, setComments] = useState([])
  const [errore, setErrore] = useState(null)
  // quando questo numero cambia, le recensioni vengono ricaricate
  const [aggiornamenti, setAggiornamenti] = useState(0)

  // useEffect prende il posto di componentDidUpdate:
  // riparte solo quando cambia il libro (bookId) o dopo una nuova recensione
  useEffect(() => {
    if (!bookId) return

    // se cambio libro prima della risposta, la richiesta vecchia viene annullata
    const controller = new AbortController()

    const fetchComments = async () => {
      try {
        if (!API_TOKEN) throw new Error('manca VITE_API_TOKEN nel file .env')

        const response = await fetch(COMMENTS_URL + bookId, {
          headers: { Authorization: `Bearer ${API_TOKEN}` },
          signal: controller.signal,
        })
        if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

        const data = await response.json()
        setComments(data)
        setErrore(null)
      } catch (error) {
        if (error.name !== 'AbortError') setErrore(error.message)
      }
    }

    fetchComments()

    return () => controller.abort()
  }, [bookId, aggiornamenti])

  const ricarica = () => {
    setAggiornamenti((numero) => numero + 1)
  }

  const deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${API_TOKEN}` },
      })
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      setComments((precedenti) => precedenti.filter((comment) => comment._id !== id))
      setErrore(null)
    } catch (error) {
      setErrore(error.message)
    }
  }

  // la sezione è sempre visibile: senza libro mostra solo un messaggio
  if (!bookId) {
    return <p>Seleziona un libro per leggere le recensioni.</p>
  }

  return (
    <>
      {errore && <AvvisoErrore message={errore} />}

      <AggiungiRecensione bookId={bookId} onCommentAdded={ricarica} />

      <h3 className="fs-6 mt-3">Recensioni</h3>
      <ListaRecensioni comments={comments} onDelete={deleteComment} />
    </>
  )
}

export default AreaRecensioni
