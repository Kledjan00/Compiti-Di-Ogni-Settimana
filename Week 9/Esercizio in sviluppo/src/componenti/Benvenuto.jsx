import { Alert } from 'react-bootstrap'

// al posto del vecchio Jumbotron (tolto da Bootstrap 5) uso un Alert
const Benvenuto = () => (
  <Alert variant="secondary" className="text-center">
    <Alert.Heading>Benvenuti in EpiBooks!</Alert.Heading>
    <p className="mb-0">Il catalogo dei libri fantasy</p>
  </Alert>
)

export default Benvenuto
