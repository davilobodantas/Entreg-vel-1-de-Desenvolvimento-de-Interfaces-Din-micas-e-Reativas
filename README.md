# Minha Primeira Aplicação React

Primeira aplicação React, criada com **Vite** (template React). O projeto pratica JSX, componentização, props, Fragments e renderização de listas.

🔗 **Repositório:** https://github.com/davilobodantas/Entreg-vel-1-de-Desenvolvimento-de-Interfaces-Din-micas-e-Reativas.git

## Como executar

```bash
npm install
npm run dev
```

Depois abra o endereço mostrado no terminal (normalmente `http://localhost:5173`).

## Estrutura do projeto

```
src/
├── components/
│   ├── Header/   (Header.jsx + Header.css)
│   ├── Footer/   (Footer.jsx + Footer.css)
│   ├── Card/     (Card.jsx + Card.css)
│   └── Lista/    (Lista.jsx + Lista.css)
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## O que foi feito

- **Parte 1:** projeto criado com Vite (template React), boilerplate removido e pasta `src/components` criada.
- **Parte 2:** componentes `Header` (título via prop), `Footer` (texto via prop) e `Card` (recebe `titulo`, `descricao` e `categoria` via props). O `App` renderiza os três dentro de um Fragment `<> </>`.
- **Parte 3:** componente `Lista`, que recebe um array de strings via props e renderiza uma `<ul>` com `.map()`, usando `key` em cada `<li>`.
- **Parte 4:** reflexão abaixo.

## Parte 4 – Reflexão

### Qual a diferença entre a abordagem imperativa e a declarativa?

Na abordagem **imperativa** (JavaScript puro e manipulação do DOM), o código descreve **como** chegar ao resultado, passo a passo. Para mostrar uma lista, por exemplo, é preciso selecionar o elemento (`document.querySelector`), criar cada nó (`createElement`), definir o texto, inserir no DOM (`appendChild`) e, quando os dados mudam, lembrar de remover, atualizar ou reordenar manualmente cada nó afetado. Quanto maior a aplicação, mais difícil fica manter a tela sincronizada com os dados.

Na abordagem **declarativa** (React), o código descreve **o que** a interface deve mostrar para um determinado estado ou conjunto de dados. Escrevemos o componente como uma função que recebe props e devolve JSX, e o React cuida de criar e atualizar o DOM. Para mudar a tela, mudamos os dados; não mexemos nos elementos diretamente. O código fica mais curto, previsível e fácil de manter, e os componentes podem ser reutilizados.

### Por que o Virtual DOM otimiza a performance?

O Virtual DOM é uma representação da interface em objetos JavaScript, mantida em memória. Mexer no DOM real é relativamente caro, porque pode forçar o navegador a recalcular estilos e layout e a repintar a tela. Quando os dados mudam, o React:

1. gera uma nova árvore virtual;
2. compara com a anterior (processo chamado de *diffing*, ou reconciliação);
3. aplica no DOM real **somente as diferenças**, agrupando as alterações.

Assim, em vez de reconstruir a página inteira, apenas as partes que mudaram são atualizadas. É nesse processo que a prop `key` ajuda: ela permite ao React identificar quais itens de uma lista foram adicionados, removidos ou reordenados, evitando recriar elementos à toa.

## Tecnologias

- React 18
- Vite 5
