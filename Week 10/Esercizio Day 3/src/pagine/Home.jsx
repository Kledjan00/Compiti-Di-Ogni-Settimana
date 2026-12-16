import { useSearchParams } from 'react-router'
import TitleBar from '../componenti/TitleBar'
import MovieGallery from '../componenti/Galleriafilm'
import Carosello from '../componenti/Carosello'

const Home = () => {
  // legge il "q" dell'indirizzo, per esempio /?q=batman
  const [searchParams] = useSearchParams()
  const ricerca = searchParams.get('q')

  return (
    <>
      <TitleBar titolo="Home" />

      {ricerca ? (
        <MovieGallery title={`Risultati per: ${ricerca}`} query={ricerca} limit={10} />
      ) : (
        <>
          <Carosello />
          <MovieGallery title="Harry Potter" query="harry potter" limit={6} />
          <MovieGallery title="Avengers" query="avengers" limit={6} />
          <MovieGallery title="Star Wars" query="star wars" limit={6} />
        </>
      )}
    </>
  )
}

export default Home
