import SchedaLibro from './SchedaLibro'

const ElencoLibri = ({ books, selectedBookId, onSelect }) => (
  <div className="elenco-libri">
    {books.map((libro) => (
      <SchedaLibro
        key={libro.asin}
        book={libro}
        selected={libro.asin === selectedBookId}
        onSelect={onSelect}
      />
    ))}
  </div>
)

export default ElencoLibri
