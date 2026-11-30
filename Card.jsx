import './Card.css'

function Card({ titulo, descricao, categoria }) {
  return (
    <article className="card">
      <span className="card__categoria">{categoria}</span>
      <h3 className="card__titulo">{titulo}</h3>
      <p className="card__descricao">{descricao}</p>
    </article>
  )
}

export default Card
