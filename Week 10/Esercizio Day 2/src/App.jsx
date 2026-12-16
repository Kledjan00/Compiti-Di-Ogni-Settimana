import { useState } from 'react'
import { Container } from 'react-bootstrap'
import ElencoLibri from './componenti/ElencoLibri'
import AreaRecensioni from './componenti/AreaRecensioni'
import fantasy from './dati/fantasy.json'

// App è il genitore comune di ElencoLibri e AreaRecensioni (due componenti "fratelli").
// Per questo il libro selezionato sta nello stato di App (state lifting):
// scende ai figli con le props e risale con la funzione setSelectedBookId.
const App = () => {
  // asin del libro cliccato, null = nessun libro
  const [selectedBookId, setSelectedBookId] = useState(null)

  return (
    <Container as="main" className="my-4">
      <div className="colonna-libri">
        <ElencoLibri books={fantasy} selectedBookId={selectedBookId} onSelect={setSelectedBookId} />
      </div>
      <div className="colonna-recensioni">
        <AreaRecensioni bookId={selectedBookId} />
      </div>
    </Container>
  )
}

export default App
