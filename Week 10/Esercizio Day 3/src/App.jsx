import { Route, Routes } from 'react-router'
import Struttura from './componenti/Struttura'
import Home from './pagine/Home'
import Catalogo from './pagine/Catalogo'
import DettaglioFilm from './pagine/DettaglioFilm'
import NonTrovata from './pagine/NonTrovata'

const App = () => (
  <Routes>
    {/* navbar e footer restano fissi, cambia solo la pagina in mezzo */}
    <Route element={<Struttura />}>
      {/* rotte statiche */}
      <Route path="/" element={<Home />} />
      <Route path="/tv-shows" element={<Catalogo key="serie" titolo="TV Shows" type="series" />} />
      <Route path="/movies" element={<Catalogo key="film" titolo="Movies" type="movie" />} />

      {/* rotta dinamica: movieId cambia in base al film */}
      <Route path="/details/:movieId" element={<DettaglioFilm />} />

      {/* qualsiasi altro indirizzo */}
      <Route path="*" element={<NonTrovata />} />
    </Route>
  </Routes>
)

export default App
