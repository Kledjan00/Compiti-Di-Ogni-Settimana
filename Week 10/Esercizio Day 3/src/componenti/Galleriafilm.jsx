import { Component } from 'react'
import { OMDB_KEY, OMDB_URL } from '../configurazione'
import MovieCard from './GalleriaCard'
import Caricamento from './Caricamento'
import AvvisoErrore from './AvvisoErrore'

class MovieGallery extends Component {
  state = {
    movies: [],
    isLoading: true,
    errore: null,
  }

  componentDidMount() {
    this.fetchMovies()
  }

  componentDidUpdate(prevProps) {
    if (prevProps.query !== this.props.query) {
      this.setState({ movies: [], isLoading: true, errore: null })
      this.fetchMovies()
    }
  }

  fetchMovies = async () => {
    try {
      let url = `${OMDB_URL}?apikey=${OMDB_KEY}&s=${this.props.query}`
      // type è "movie" o "series": lo passano le pagine Movies e TV Shows
      if (this.props.type) url += `&type=${this.props.type}`
      const response = await fetch(url)
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      const data = await response.json()
      if (data.Response === 'False') throw new Error(data.Error)

      this.setState({ movies: data.Search })
    } catch (error) {
      this.setState({ errore: error.message })
    } finally {
      this.setState({ isLoading: false })
    }
  }

  render() {
    return (
      <section className="gallery">
        <h2>{this.props.title}</h2>

        {this.state.isLoading && <Caricamento />}
        {this.state.errore && <AvvisoErrore message={this.state.errore} />}

        <div>
          {this.state.movies.slice(0, this.props.limit).map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      </section>
    )
  }
}

export default MovieGallery
