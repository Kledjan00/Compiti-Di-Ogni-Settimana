import { Button, Col, Row } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router'
import SchedaFilm from '../componenti/SchedaFilm'
import AreaRecensioni from '../componenti/AreaRecensioni'

const DettaglioFilm = () => {
  // l'id del film arriva dall'indirizzo (/details/:movieId)
  const { movieId } = useParams()
  const navigate = useNavigate()

  return (
    <div className="my-4">
      {/* -1 torna alla pagina precedente */}
      <Button variant="outline-light" size="sm" className="mb-3" onClick={() => navigate(-1)}>
        Indietro
      </Button>

      <Row>
        <Col md={7}>
          {/* key: se cambia film i componenti ripartono da zero */}
          <SchedaFilm key={movieId} movieId={movieId} />
        </Col>
        <Col md={5}>
          <AreaRecensioni key={movieId} movieId={movieId} />
        </Col>
      </Row>
    </div>
  )
}

export default DettaglioFilm
