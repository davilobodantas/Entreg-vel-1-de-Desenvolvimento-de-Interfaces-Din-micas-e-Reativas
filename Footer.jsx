import './Footer.css'

function Footer({ texto }) {
  return (
    <footer className="footer">
      <p className="footer__texto">
        {texto} &copy; {new Date().getFullYear()}
      </p>
    </footer>
  )
}

export default Footer
