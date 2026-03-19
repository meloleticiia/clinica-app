 ## Clínica App

Sistema simples para simular o atendimento de uma clínica médica.
O projeto permite que usuários façam cadastro, login e agendem consultas, além de trazer algumas funcionalidades extras como busca de endereço e previsão do tempo.

 ## Sobre o projeto

Esse projeto foi desenvolvido com o objetivo de praticar conceitos de desenvolvimento web, como:

criação de API com Node.js

autenticação de usuários

consumo de APIs externas

integração entre frontend e backend

 ## Tecnologias utilizadas

Frontend: Vue.js

Backend: Node.js + Express

Banco de dados: MongoDB

Autenticação: JWT e bcrypt

API de CEP: ViaCEP

API de clima: Open-Meteo

 ## Funcionalidades

Cadastro e login de usuários

Senhas protegidas com criptografia

Diferentes tipos de usuário:

Paciente

Secretário

Agendamento de consultas

Listagem de consultas

Edição e exclusão de consultas

Busca automática de endereço pelo CEP

Exibição da previsão do tempo no dia da consulta

 ## Como rodar o projeto
1. Clonar o repositório
git clone https://github.com/seu-usuario/clinica-app.git
cd clinica-app
2. Rodar o backend
cd backend
npm install

## Criar um arquivo .env:

PORT=3005
MONGO_URI=sua_string_do_mongo
JWT_SECRET=seu_segredo

## Rodar o servidor:

node server.js
3. Rodar o frontend
cd frontend
npm install
npm run dev

Depois acesse no navegador:

http://localhost:5173
 

📁 Estrutura do projeto
clinica-app/
├── backend/
├── frontend/

## 🎯 Objetivo

Desenvolver uma aplicação simples para simular o funcionamento de uma clínica, permitindo praticar conceitos de desenvolvimento web.
