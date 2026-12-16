import TitleBar from '../componenti/TitleBar'
import MovieGallery from '../componenti/Galleriafilm'

// la stessa pagina serve per TV Shows e Movies: cambiano titolo e type
const Catalogo = ({ titolo, type }) => (
  <>
    <TitleBar titolo={titolo} />
    <MovieGallery title="Star Wars" query="star wars" type={type} limit={6} />
    <MovieGallery title="Batman" query="batman" type={type} limit={6} />
    <MovieGallery title="Spider-Man" query="spider-man" type={type} limit={6} />
  </>
)

export default Catalogo
