# AGENTS.md

## Visao geral

Este repositorio e uma implementacao do TabNews para o curso.dev, desenvolvida com o apoio de agentes de IA.

O projeto ainda esta em estagio inicial. Atualmente, a aplicacao exibe uma lista simples de nomes na pagina inicial; ainda nao existem posts, comentarios, usuarios ou autenticacao.

## Stack

- Next.js 16.2.12
- React 19.2.0
- React DOM 19.2.0
- JavaScript
- App Router do Next.js
- ESLint
- Prettier

## Estrutura principal

- `app/page.js`: pagina inicial, atualmente renderiza a lista de nomes.
- `app/layout.js`: layout raiz, importa os estilos globais e define metadados basicos.
- `app/globals.css`: estilos globais da aplicacao.
- `package.json`: dependencias e scripts do projeto.
- `README.md`: descricao resumida do repositorio.

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a build de producao.
- `npm run start`: inicia a aplicacao em modo de producao.
- `npm run lint`: verifica o codigo com ESLint.
- `npm run format`: formata os arquivos com Prettier.
- `npm run format:check`: verifica a formatacao com Prettier.

## Diretrizes de desenvolvimento

- Toda rota deve ter um teste E2E que faça uma requisição HTTP ao servidor real, com PostgreSQL real disponível. Para rotas que consultam o banco, valide a resposta contra o banco real, sem mocks.

- Preserve o uso do App Router e a estrutura existente em `app/`.
- Mantenha o idioma da interface e dos metadados em portugues do Brasil quando nao houver requisito contrario.
- Antes de considerar uma alteracao concluida, execute `npm run lint` e `npm run format:check`.
- Valide a aplicacao com os comandos relevantes do `package.json`, especialmente `npm run build` para mudancas que afetem a compilacao.
