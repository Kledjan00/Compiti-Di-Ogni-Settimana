// function component: riceve il testo da App come prop
import './Button.css'

const Button = ({ testo }) => {
  return (
    <div>
      <button className="bottone">{testo}</button>
    </div>
  )
}

export default Button
