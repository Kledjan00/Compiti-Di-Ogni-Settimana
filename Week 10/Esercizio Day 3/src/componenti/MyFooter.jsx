import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

// una lista per ogni colonna
const columns = [
  ['Audio and Subtitles', 'Media Center', 'Privacy', 'Contact us'],
  ['Audio Description', 'Investor Relations', 'Legal Notices'],
  ['Help Center', 'Jobs', 'Cookie Preferences'],
  ['Gift Cards', 'Terms of Use', 'Corporate Information'],
]

// tutto il footer è solo grafico
const MyFooter = () => (
  <footer className="my-footer">
    <div className="social">
      <FaFacebook />
      <FaInstagram />
      <FaTwitter />
      <FaYoutube />
    </div>

    <div>
      {columns.map((links) => (
        <ul key={links[0]} className="footer-column">
          {links.map((link) => (
            <li key={link}>
              <a href="#">{link}</a>
            </li>
          ))}
        </ul>
      ))}
    </div>

    <button type="button" className="service-code">
      Service Code
    </button>
    <p>Clone realizzato per un esercizio Epicode</p>
  </footer>
)

export default MyFooter
