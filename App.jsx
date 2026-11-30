import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Card from './components/Card/Card'
import Lista from './components/Lista/Lista'
import './App.css'

// Dados que serão passados aos componentes via props.
const cards = [
  {
    id: 1,
    titulo: 'JSX',
    descricao:
      'Sintaxe que mistura JavaScript e marcação parecida com HTML, usada para descrever a interface.',
    categoria: 'Sintaxe',
  },
  {
    id: 2,
    titulo: 'Componentes',
    descricao:
      'Funções que retornam JSX. Cada uma cuida de um pedaço da tela e pode ser reutilizada.',
    categoria: 'Estrutura',
  },
  {
    id: 3,
    titulo: 'Props',
    descricao:
      'Dados enviados do componente pai para o filho, como os argumentos de uma função.',
    categoria: 'Dados',
  },
]

const conceitos = [
  'Componentes funcionais',
  'JSX e expressões com {}',
  'Props',
  'Renderização de listas com .map()',
  'Prop key',
]

function App() {
  // O Fragment <> </> permite devolver vários elementos
  // sem criar uma <div> extra no DOM (regra do elemento raiz único).
  return (
    <>
      <Header titulo="Minha Primeira Aplicação React" />

      <main className="conteudo">
        <h2>Conceitos iniciais</h2>
        <section className="grade-cards">
          {cards.map((item) => (
            <Card
              key={item.id}
              titulo={item.titulo}
              descricao={item.descricao}
              categoria={item.categoria}
            />
          ))}
        </section>

        <h2>O que foi praticado</h2>
        <Lista itens={conceitos} />
      </main>

      <Footer texto="Feito com React + Vite" />
    </>
  )
}

export default App
