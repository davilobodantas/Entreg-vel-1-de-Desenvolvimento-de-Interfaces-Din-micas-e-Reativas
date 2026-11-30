import './Lista.css'

// Recebe um array de strings via props e renderiza uma <ul> com .map().
// Cada <li> precisa de uma prop `key` única. Aqui as strings são únicas,
// então servem como key. Se pudesse haver textos repetidos, o ideal
// seria usar um id próprio em cada item.
function Lista({ itens }) {
  return (
    <ul className="lista">
      {itens.map((item) => (
        <li key={item} className="lista__item">
          {item}
        </li>
      ))}
    </ul>
  )
}

export default Lista
