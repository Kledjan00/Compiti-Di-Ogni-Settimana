import { Link } from 'react-router'

// una sola locandina: al click porta alla pagina del film
const MovieCard = ({ movie }) => (
  <div className="movie-box">
    <Link to={`/details/${movie.imdbID}`} className="movie-button">
      {/* alcuni film non hanno la locandina: OMDB scrive N/A */}
      {movie.Poster !== 'N/A' ? (
        <img className="movie-poster" src={movie.Poster} alt={movie.Title} />
      ) : (
        <span className="movie-poster no-poster">{movie.Title}</span>
      )}
    </Link>
  </div>
)

export default MovieCard
