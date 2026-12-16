import { Component } from 'react'
import { API_TOKEN, COMMENTS_URL } from '../configurazione'
import AggiungiRecensione from './AggiungiRecensione'
import ListaRecensioni from './ListaRecensioni'
import Caricamento from './Caricamento'
import AvvisoErrore from './AvvisoErrore'

class AreaRecensioni extends Component {
  state = {
    comments: [],
    isLoading: true,
    errore: null,
  }

  componentDidMount() {
    this.fetchComments()
  }

  fetchComments = async () => {
    try {
      if (!API_TOKEN) throw new Error('manca VITE_API_TOKEN nel file .env')

      const response = await fetch(COMMENTS_URL + this.props.movieId, {
        headers: { Authorization: `Bearer ${API_TOKEN}` },
      })
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      const comments = await response.json()
      this.setState({ comments: comments, errore: null })
    } catch (error) {
      this.setState({ errore: error.message })
    } finally {
      this.setState({ isLoading: false })
    }
  }

  deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${API_TOKEN}` },
      })
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      const comments = this.state.comments.filter((comment) => comment._id !== id)
      this.setState({ comments: comments, errore: null })
    } catch (error) {
      this.setState({ errore: error.message })
    }
  }

  render() {
    const { comments, isLoading, errore } = this.state

    return (
      <>
        {errore && <AvvisoErrore message={errore} />}

        <AggiungiRecensione movieId={this.props.movieId} onCommentAdded={this.fetchComments} />

        <h3 className="fs-6 mt-3">Recensioni</h3>
        {isLoading && <Caricamento />}
        {!isLoading && !errore && comments.length === 0 && <p>Ancora nessuna recensione.</p>}

        <ListaRecensioni comments={comments} onDelete={this.deleteComment} />
      </>
    )
  }
}

export default AreaRecensioni
