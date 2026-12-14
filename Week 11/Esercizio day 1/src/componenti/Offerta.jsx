import { Button } from 'react-bootstrap'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router'
import { aggiungiPreferito, rimuoviPreferito } from '../redux/preferitiSlice'

const Offerta = ({ offerta }) => {
  const dispatch = useDispatch()
  const preferiti = useSelector((state) => state.preferiti.content)
  const isPreferito = preferiti.some((preferito) => preferito._id === offerta._id)

  return (
    <div className="offerta border rounded">
      <div className="colonna-azienda">
        <Button
          variant="link"
          className="text-warning p-0 me-2"
          aria-label={isPreferito ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
          onClick={() => dispatch(isPreferito ? rimuoviPreferito(offerta._id) : aggiungiPreferito(offerta))}
        >
          {isPreferito ? <FaStar /> : <FaRegStar />}
        </Button>
        <Link to={`/company/${encodeURIComponent(offerta.company_name)}`}>{offerta.company_name}</Link>
      </div>
      <div className="colonna-titolo">
        <a href={offerta.url} target="_blank" rel="noreferrer">{offerta.title}</a>
      </div>
    </div>
  )
}

export default Offerta
