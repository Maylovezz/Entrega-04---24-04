# 📰 Notícia API

API RESTful para gerenciamento de notícias, construída com TypeScript, Express, SQLite e Drizzle ORM.

## 🛠️ Tecnologias

- TypeScript
- Express
- SQLite
- Drizzle ORM

## 📋 Pré-requisitos

- Node.js 18+
- npm

## 🚀 Como executar

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd noticia-api
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Crie a tabela no banco de dados
```bash
npm run db:push
```

### 4. Inicie o servidor
```bash
npm run dev
```

O servidor vai rodar em `http://localhost:3000`

## 📡 Rotas

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/noticias` | Lista todas as notícias |
| GET | `/noticias/:id` | Busca uma notícia pelo ID |
| POST | `/noticias` | Cria uma nova notícia |
| PUT | `/noticias/:id` | Edita uma notícia |
| DELETE | `/noticias/:id` | Apaga uma notícia |

## 📦 Exemplo de body (POST e PUT)

```json
{
  "titulo": "Minha notícia",
  "texto": "Conteúdo da notícia"
}
```