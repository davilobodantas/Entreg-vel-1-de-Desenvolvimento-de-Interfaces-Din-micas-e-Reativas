import './Header.css'

function Header({ titulo }) {
  return (
    <header className="header">
      <h1 className="header__titulo">{titulo}</h1>
    </header>
  )
}

export default Header
