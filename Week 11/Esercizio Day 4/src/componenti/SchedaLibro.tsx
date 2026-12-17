import { Link } from 'react-router'
import type { Libro } from '../tipi/libro'

interface SchedaLibroProps {
  libro: Libro
}

const SchedaLibro = ({ libro }: SchedaLibroProps) => {
  // dalla key "/works/OL45804W" tengo solo l'id finale
  const id = libro.key.replace('/works/', '')

  return (
    <div className="scheda border rounded">
      <div className="colonna-titolo">
        <Link to={`/libro/${id}`}>{libro.title}</Link>
      </div>
      <div className="colonna-autore">
        {libro.author_name?.[0] ?? 'Autore sconosciuto'} — {libro.first_publish_year ?? '?'}
      </div>
    </div>
  )
}

export default SchedaLibro
