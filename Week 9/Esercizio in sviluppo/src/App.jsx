// App è il componente padre: importa i figli e gli passa i dati con le props
import { Container } from 'react-bootstrap'
import BarraNavigazione from './componenti/BarraNavigazione'
import Benvenuto from './componenti/Benvenuto'
import ListaLibri from './componenti/ListaLibri'
import PiePagina from './componenti/PiePagina'
import Bottone from './componenti/Bottone'
import Immagine from './componenti/Immagine'
import logoReact from './immagini/logoReact.png'
import sviluppoWeb from './immagini/sviluppoWeb.png'
import fantasy from './dati/fantasy.json'

const App = () => (
  <>
    <BarraNavigazione />

    <Container as="main" className="my-4">
      <Benvenuto />
      <ListaLibri books={fantasy} />

      {/* esercizio giorno 1: Bottone e Immagine chiamati due volte */}
      <section className="giorno1 my-5">
        <h2 className="h4">Giorno 1: Button e Image</h2>
        <Bottone testo="Sono un button" />
        <Immagine immagine={logoReact} descrizione="Logo di React" />
        <Immagine immagine={sviluppoWeb} descrizione="Sviluppatore al computer" />
        <Bottone testo="Sono un nuovo button, sto altrove" />
      </section>
    </Container>

    <PiePagina />
  </>
)

export default App
