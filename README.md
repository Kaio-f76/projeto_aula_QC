# Projeto IFF Aula QC

Este projeto é uma aplicação **full stack** que integra um **frontend em JavaScript** com um **backend em Node.js/Express** e banco de dados SQLite. Ele implementa um CRUD de usuários com cadastro, listagem, edição e exclusão, além de testes automatizados para validar as funcionalidades.

## Estrutura

- **Frontend (public/script.js)**  
  - Formulário para cadastrar e atualizar usuários.  
  - Lista dinâmica de usuários com botões de editar e excluir.  
  - Comunicação com o backend via `fetch` (API REST).  

- **Backend (src/server.ts, controllers, services, repositories)**  
  - API REST construída com Express.  
  - Rotas:  
    - `GET /api/users` → lista todos os usuários  
    - `GET /api/users/:id` → busca usuário por ID  
    - `POST /api/users` → cria novo usuário  
    - `PUT /api/users/:id` → atualiza usuário existente  
    - `DELETE /api/users/:id` → exclui usuário  
  - Banco de dados SQLite inicializado com `initDb`.  
  - Camadas organizadas em **Controller → Service → Repository** para separar responsabilidades.  

- **Testes (src/tests/user.test.ts)**  
  - Utiliza **Jest** + **supertest** para simular requisições HTTP.  
  - Testes cobrem todo o fluxo CRUD: criar, listar, buscar, atualizar, excluir e tratar erros.  

## Conexão Frontend ↔ Backend

O frontend consome a API exposta pelo backend (`http://localhost:3001/api/users`).  
- Ao enviar o formulário, o frontend faz `POST` ou `PUT`.  
- Ao carregar a página, faz `GET` para listar usuários.  
- Botões de editar e excluir disparam `GET /:id` e `DELETE /:id`.  
- As respostas do backend são exibidas dinamicamente na interface com mensagens de sucesso ou erro.

## Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/Kaio-f76/projeto_aula_QC.git
   cd projeto_aula_QC
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure o banco de dados (SQLite é inicializado automaticamente pelo `initDb`).

## Execução

- Para rodar o servidor:
  ```bash
  npm start
  ```
  O backend estará disponível em `http://localhost:3001`.

- Para rodar os testes:
  ```bash
  npm test
  ```

## Observações

- Durante os testes, o servidor não abre a porta (`app.listen`) para evitar conflitos; o Jest usa diretamente a instância do `app`.  
- O frontend deve ser servido a partir da pasta `public` (já configurada no `server.ts`).  
- O projeto segue boas práticas de separação de camadas e inclui validações básicas no frontend.

