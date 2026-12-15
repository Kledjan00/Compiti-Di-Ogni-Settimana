import { useSelector } from 'react-redux'
import Offerta from '../componenti/Offerta'

const Preferiti = () => {
  const preferiti = useSelector((state) => state.preferiti.content)

  return (
    <>
      <h1 className="mb-3">Preferiti</h1>
      {preferiti.map((offerta) => (
        <Offerta key={offerta._id} offerta={offerta} />
      ))}
    </>
  )
}

export default Preferiti
