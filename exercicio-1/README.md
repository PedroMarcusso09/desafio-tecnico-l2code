## Descrição

Este projeto é um exemplo de aplicação NestJS criada para o desafio técnico L2. O objetivo é demonstrar habilidades com TypeScript, Node.js e boas práticas de desenvolvimento backend.

## Stack Utilizada

- [NestJS](https://nestjs.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Node.js](https://nodejs.org/)
- [Docker](https://www.docker.com/)
- [Jest](https://jestjs.io/) (para testes)

## Pré-requisitos

- Node.js
- npm
- Docker 
- Docker Compose

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as variáveis necessárias. Exemplo:

```env
JWT_SECRET=segredoSuperSecreto123
JWT_EXPIRES_IN=1h
```

Adapte os valores conforme sua configuração.

## Execução local

### Usando Docker

```bash
# Construir a imagem
docker build -t desafio-l2-api .

# Rodar o container
docker run -p 3000:3000 desafio-l2-api
``` 

### Rodando os testes com Docker

```bash
docker compose run --rm test
```
