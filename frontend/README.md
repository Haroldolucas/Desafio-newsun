# Desafio NewSun - Plataforma de Simulação

Este projeto foi desenvolvido a partir de um desafio técnico proposto pela NewSun.

A proposta era construir uma aplicação completa para gerenciamento de simulações, permitindo cadastrar, listar, editar e excluir dados.  
Mais do que apenas entregar as funcionalidades, foquei em entender como cada parte da aplicação se conecta — do frontend ao banco de dados.

Foi um projeto importante na minha evolução como Desenvolvedor Web, principalmente pela integração entre as camadas da aplicação.

---

## Funcionalidades

- Cadastro de simulações
- Listagem de registros salvos
- Edição de nome, email e telefone
- Exclusão de simulações

---

## Tecnologias Utilizadas

### Frontend
- Next.js
- React
- TypeScript
- TailwindCSS
- Axios

### Backend
- Node.js
- Express

### Banco de Dados
- MySQL
- Prisma ORM

---

## Screenshots do Projeto

### Página Inicial
![Home](./public/readme/home.jpeg)

### Página de Simulação
![Simular](./public/readme/simular.jpeg)

### Página de Listagem
![Listagem](./public/readme/listagem.jpeg)

---

## Aprendizados

Durante o desenvolvimento enfrentei desafios como:

- Integração entre frontend e backend
- Tratamento de erros (404 e 500)
- Configuração de rotas dinâmicas
- Ajustes em migrations com Prisma
- Organização do projeto e versionamento com Git

Esse projeto reforçou minha base em desenvolvimento full stack e aumentou minha segurança ao trabalhar com APIs e banco de dados.

---

## Como rodar o projeto

1. Clone o repositório:
git clone https://github.com/Haroldolucas/Desafio-newsun.git

2. Instale as dependências:
npm install

3. Configure o arquivo `.env` com sua conexão MySQL

4. Execute as migrations:
npx prisma migrate dev

5. Inicie o projeto:
npm run dev