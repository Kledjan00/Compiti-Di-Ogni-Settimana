import { Component } from 'react'
import { Carousel } from 'react-bootstrap'
import { OMDB_KEY, OMDB_URL } from '../configurazione'
import Caricamento from './Caricamento'
import AvvisoErrore from './AvvisoErrore'

class Carosello extends Component {
  state = {
    movies: [],
    isLoading: true,
    errore: null,
  }

  componentDidMount() {
    this.fetchMovies()
  }

  fetchMovies = async () => {
    try {
      const response = await fetch(`${OMDB_URL}?apikey=${OMDB_KEY}&s=lord of the rings`)
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      const data = await response.json()
      if (data.Response === 'False') throw new Error(data.Error)

      const movies = data.Search.filter((movie) => movie.Poster !== 'N/A').slice(0, 5)
      this.setState({ movies: movies })
    } catch (error) {
      this.setState({ errore: error.message })
    } finally {
      this.setState({ isLoading: false })
    }
  }

  render() {
    const { movies, isLoading, errore } = this.state

    return (
      <div className="carosello">
        {isLoading && <Caricamento />}
        {errore && <AvvisoErrore message={errore} />}

        {movies.length > 0 && (
          <Carousel interval={3000} data-bs-theme="light">
            {movies.map((movie) => (
              <Carousel.Item key={movie.imdbID}>
                <img src={movie.Poster} alt={movie.Title} />
              </Carousel.Item>
            ))}
          </Carousel>
        )}
      </div>
    )
  }
}

export default Carosello
