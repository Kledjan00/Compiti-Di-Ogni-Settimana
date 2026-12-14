import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import Offerta from '../componenti/Offerta'
import { URL_OFFERTE } from '../configurazione'

const Azienda = () => {
  const { company } = useParams()
  const [offerte, setOfferte] = useState([])

  useEffect(() => {
    const caricaOfferte = async () => {
      try {
        const response = await fetch(`${URL_OFFERTE}?company=${encodeURIComponent(company)}`)
        const risultato = await response.json()
        setOfferte(risultato.data)
      } catch (error) {
        console.log(error)
      }
    }
    caricaOfferte()
  }, [company])

  return (
    <>
      <h1 className="mb-3">Offerte di {company}</h1>
      {offerte.map((offerta) => (
        <Offerta key={offerta._id} offerta={offerta} />
      ))}
    </>
  )
}

export default Azienda
