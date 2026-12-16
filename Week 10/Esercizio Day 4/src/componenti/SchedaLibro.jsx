import { Card } from 'react-bootstrap'

// non ha stato: sa se è selezionato dalle props e, al click, avvisa App con onSelect
const SchedaLibro = ({ book, selected, onSelect }) => (
  <div className="libro-box">
    <Card className="border-0">
      <button
        type="button"
        // data-testid serve ai test per trovare i libri
        data-testid="libro"
        className={selected ? 'libro-bottone libro-selezionato' : 'libro-bottone'}
        onClick={() => onSelect(book.asin)}
      >
        <img className="libro-copertina" src={book.img} alt={book.title} />
        <span className="libro-titolo">{book.title}</span>
      </button>
    </Card>
  </div>
)

export default SchedaLibro
