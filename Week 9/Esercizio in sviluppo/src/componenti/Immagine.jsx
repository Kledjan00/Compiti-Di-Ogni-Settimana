// class component: riceve immagine e descrizione come props
import { Component } from 'react'

class Immagine extends Component {
  render() {
    return (
      <div>
        {/* nelle classi le props si leggono con this.props */}
        <img src={this.props.immagine} alt={this.props.descrizione} />
        <button>Sono un button collegato alle immagini</button>
      </div>
    )
  }
}

export default Immagine
