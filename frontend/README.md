# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.




<*

Projeto: Sistema de Usuários + Consulta de Clima

Descrição

Este projeto foi desenvolvido para integrar backend (Node.js + Express + Sequelize + MySQL) e frontend (React + Vite).

Ele possui duas principais funcionalidades:

Gerenciamento de usuários – CRUD simples com dados populados a partir de um arquivo CSV de 10 milhões de registros.

Consulta de clima – Busca informações climáticas em tempo real utilizando a API do WeatherAPI
, exibindo gráficos e mapa da cidade.

Tecnologias utilizadas

Backend

Node.js – ambiente de execução.

Express.js – framework para criar rotas e servidor HTTP.

Sequelize – ORM para integração com MySQL.

MySQL – banco de dados relacional.

dotenv – gerenciar variáveis de ambiente.

csv-parser + zlib – leitura de arquivo CSV compactado.

axios – chamadas externas para APIs de clima.

Frontend

React – biblioteca de construção da interface.

Vite – ferramenta de build e servidor local.

React Router DOM – navegação entre páginas.

Axios – comunicação com backend.

Chart.js + react-chartjs-2 – gráficos de temperatura.

Leaflet + react-leaflet – mapa interativo.

Estrutura do projeto
Backend
backend/
 ├─ src/
 │   ├─ db.js               # Conexão com banco
 │   ├─ server.js           # Configuração do servidor Express
 │   ├─ seed.js             # Script para popular banco com CSV
 │   ├─ models/
 │   │   └─ User.js         # Definição do modelo User
 │   └─ routes/
 │       ├─ userRoutes.js   # Rotas para CRUD de usuários
 │       └─ weatherRoutes.js# Rotas para consulta de clima
 ├─ .env                    # Configurações sensíveis
 └─ package.json

Frontend
frontend/
 ├─ src/
 │   ├─ App.jsx             # Definição das rotas
 │   ├─ pages/
 │   │   ├─ Home.jsx        # Listagem de usuários
 │   │   ├─ NewUser.jsx     # Formulário para cadastro
 │   │   ├─ UserDetails.jsx # Detalhes de usuário
 │   │   └─ Weather.jsx     # Tela de consulta de clima
 │   └─ services/
 │       └─ api.js          # Configuração do Axios
 └─ package.json

Como rodar o projeto
 Banco de Dados

Crie um banco no MySQL:

CREATE DATABASE weather_users;

Configurar .env no backend
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASS=sua_senha
DB_NAME=weather_users
PORT=4000
WEATHERAPI_KEY=sua_chave_weatherapi_aqui

Instalar dependências

No backend:

npm install


No frontend:

npm install

 Popular banco com users.csv.gz

Coloque o arquivo users.csv.gz dentro da pasta backend/src/.
Depois rode:

node src/seed.js


Esse script:

Sincroniza o banco.

Lê o CSV em stream (sem estourar memória).

Insere usuários em lotes (bulkCreate).

Ignora duplicados no campo email.

Rodar servidores

Backend:

npm run dev


Frontend:

npm run dev

🛠️ Funcionalidades implementadas
Backend

/users

GET /users → lista usuários (filtro por name ou email via query string).

GET /users/:id → retorna detalhes de um usuário.

POST /users → cria novo usuário.

/weather/:city

Busca clima atual + previsão do dia para a cidade escolhida.

Retorna dados de temperatura, umidade, chance de chuva, gráficos e alertas.

Frontend

Home → lista todos os usuários.

NewUser → formulário de cadastro.

UserDetails → detalhes de um usuário específico.

Weather → dropdown de cidades, exibição de:

Temperatura atual.

Umidade.

Condição climática.

Gráfico de variação da temperatura hora a hora.

Mapa interativo com marcador na cidade.

Explicação dos pontos importantes

Seed com CSV gigante (10 milhões de linhas)
Utilizei csv-parser + zlib para leitura em stream, processando linha por linha.
Para evitar estouro de memória:

Dados são armazenados em lotes (ex: 5000).

bulkCreate insere em lote.

ignoreDuplicates: true impede erro de chave única.

API de clima
Integração com WeatherAPI
.
O backend faz a requisição externa e retorna os dados já prontos para o frontend.

Gráficos
Utilizado react-chartjs-2 para mostrar a variação da temperatura por hora.

Mapa
Utilizado react-leaflet com tiles do OpenStreetMap para renderizar a localização da cidade.

Conclusão

O projeto entrega:

Um backend robusto com banco de dados populado com milhões de usuários.

Um frontend intuitivo que consome a API de clima e exibe visualizações avançadas.

Estrutura modular, de fácil manutenção e escalável.

Esse README cobre tudo o que foi feito no projeto.*>