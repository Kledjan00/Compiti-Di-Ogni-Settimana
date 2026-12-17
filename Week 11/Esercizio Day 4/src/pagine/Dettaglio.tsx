import { useEffect, useState } from 'react'
import { Alert, Spinner } from 'react-bootstrap'
import { Link, useParams } from 'react-router'
import { URL_COPERTINE, URL_LIBRERIA } from '../configurazione'
import type { DettagliLibro } from '../tipi/libro'

const Dettaglio = () => {
  // quello che arriva dall'URL è sempre una stringa
  const { id } = useParams<{ id: string }>()
  // all'inizio il libro non c'è, quindi il tipo può essere anche null
  const [libro, setLibro] = useState<DettagliLibro | null>(null)
  const [errore, setErrore] = useState<string | null>(null)

  useEffect(() => {
    const caricaLibro = async () => {
      try {
        const response = await fetch(`${URL_LIBRERIA}/works/${id}.json`)
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const risultato: DettagliLibro = await response.json()
        setLibro(risultato)
      } catch (error) {
        console.log(error)
        setErrore('Impossibile caricare il libro')
      }
    }
    caricaLibro()
  }, [id])

  if (errore) return <Alert variant="danger">{errore}</Alert>
  if (!libro) return <Spinner animation="border" role="status" />

  // la descrizione può essere una stringa oppure un oggetto
  let descrizione = 'Descrizione non disponibile'
  if (typeof libro.description === 'string') {
    descrizione = libro.description
  } else if (libro.description) {
    descrizione = libro.description.value
  }

  // -1 vuol dire copertina mancante
  const copertina = libro.covers?.find((numero) => numero > 0)

  return (
    <>
      <h1 className="mb-3">{libro.title}</h1>
      {copertina && <img className="copertina rounded" src={`${URL_COPERTINE}/${copertina}-M.jpg`} alt={libro.title} />}
      <p className="descrizione">{descrizione}</p>
      {libro.subjects && <p className="text-secondary">Argomenti: {libro.subjects.slice(0, 8).join(', ')}</p>}
      <Link to="/">Torna alla ricerca</Link>
    </>
  )
}

export default Dettaglio
