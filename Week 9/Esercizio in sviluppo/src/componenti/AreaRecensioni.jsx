import { Component } from 'react'
import { API_TOKEN, COMMENTS_URL } from '../configurazione'
import AggiungiRecensione from './AggiungiRecensione'
import ListaRecensioni from './ListaRecensioni'
import AvvisoErrore from './AvvisoErrore'

class AreaRecensioni extends Component {
  state = {
    comments: [],
    errore: null,
  }

  // il componente nasce quando il libro viene selezionato: è il momento di caricare le recensioni
  componentDidMount() {
    this.fetchComments()
  }

  fetchComments = async () => {
    try {
      if (!API_TOKEN) throw new Error('manca VITE_API_TOKEN nel file .env')

      // GET: recupero le recensioni del libro selezionato
      const response = await fetch(COMMENTS_URL + this.props.asin, {
        headers: { Authorization: `Bearer ${API_TOKEN}` },
      })
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      const comments = await response.json()
      this.setState({ comments: comments, errore: null })
    } catch (error) {
      this.setState({ errore: error.message })
    }
  }

  // EXTRA: eliminare una recensione
  deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${API_TOKEN}` },
      })
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      // tolgo la recensione dall'elenco senza richiamare il server
      const comments = this.state.comments.filter((comment) => comment._id !== id)
      this.setState({ comments: comments, errore: null })
    } catch (error) {
      this.setState({ errore: error.message })
    }
  }

  render() {
    return (
      <>
        {this.state.errore && <AvvisoErrore message={this.state.errore} />}

        <AggiungiRecensione asin={this.props.asin} onCommentAdded={this.fetchComments} />

        <h3 className="fs-6 mt-3">Recensioni</h3>
        <ListaRecensioni comments={this.state.comments} onDelete={this.deleteComment} />
      </>
    )
  }
}

export default AreaRecensioni
