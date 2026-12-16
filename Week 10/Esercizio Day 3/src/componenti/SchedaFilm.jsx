import { Component } from 'react'
import { Button } from 'react-bootstrap'
import { OMDB_KEY, OMDB_URL } from '../configurazione'
import Caricamento from './Caricamento'
import AvvisoErrore from './AvvisoErrore'

class SchedaFilm extends Component {
  state = {
    film: null,
    isLoading: true,
    errore: null,
  }

  componentDidMount() {
    this.fetchFilm()
  }

  fetchFilm = async () => {
    try {
      const response = await fetch(`${OMDB_URL}?apikey=${OMDB_KEY}&i=${this.props.movieId}`)
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      const data = await response.json()
      if (data.Response === 'False') throw new Error(data.Error)

      this.setState({ film: data })
    } catch (error) {
      this.setState({ errore: error.message })
    } finally {
      this.setState({ isLoading: false })
    }
  }

  render() {
    const { film, isLoading, errore } = this.state

    return (
      <div className="mb-3">
        {isLoading && <Caricamento />}
        {errore && <AvvisoErrore message={errore} />}

        {film && (
          <>
            <h2>{film.Title}</h2>
            {film.Poster !== 'N/A' && <img className="detail-poster" src={film.Poster} alt={film.Title} />}
            <p>{film.Plot}</p>
            <p className="mb-1">
              <strong>Anno:</strong> {film.Year}
            </p>
            <p className="mb-1">
              <strong>Genere:</strong> {film.Genre}
            </p>
            <p className="mb-1">
              <strong>Attori:</strong> {film.Actors}
            </p>
            <p className="mb-1">
              <strong>Voto IMDb:</strong> {film.imdbRating}
            </p>

            <Button
              as="a"
              variant="danger"
              className="mt-2"
              href={`https://www.youtube.com/results?search_query=${film.Title} trailer`}
              target="_blank"
              rel="noreferrer"
            >
              Guarda il trailer
            </Button>
          </>
        )}
      </div>
    )
  }
}

export default SchedaFilm
