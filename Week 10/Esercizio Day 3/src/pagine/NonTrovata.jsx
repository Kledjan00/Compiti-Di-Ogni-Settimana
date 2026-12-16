import { Link } from 'react-router'

const NonTrovata = () => (
  <div className="text-center my-5">
    <h2>Pagina non trovata</h2>
    <Link to="/" className="btn btn-danger">
      Torna alla home
    </Link>
  </div>
)

export default NonTrovata
