// function component: riceve il testo da App come prop
import './Bottone.css'

const Bottone = ({ testo }) => {
  return (
    <div>
      <button className="bottone">{testo}</button>
    </div>
  )
}

export default Bottone
