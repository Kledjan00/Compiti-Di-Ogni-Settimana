// libro che arriva dalla ricerca di Open Library (il ? indica un campo che può mancare)
export interface Libro {
  key: string // es. "/works/OL45804W"
  title: string
  author_name?: string[]
  first_publish_year?: number
  cover_i?: number
}

export interface RispostaRicerca {
  docs: Libro[]
}

// dettagli di un singolo libro
export interface DettagliLibro {
  title: string
  // a volte è una stringa, a volte un oggetto con dentro value
  description?: string | { value: string }
  subjects?: string[]
  covers?: number[]
}
