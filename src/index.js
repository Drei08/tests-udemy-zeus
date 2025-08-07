import express from 'express';
import cors from 'cors';
import { nameRouter } from './routes.js';

nameRouter

const app = express();

app.use(
  cors({
    exposedHeaders: ['X-Total-Count'],
  })
);
app.use(express.json());

app.get('/', (request, response) => {
  response.status(200).send({ working: true });
});

// Crie uma rota GET chamada server-error que retorne um erro 500

app.get("/server-error", (request, response) => {
    return response.status(500).send({error: true })
})

// Crie um router para as rotas de name assim como na aula
// Esse router devera ter uma rota get no /name que retorne o seu nome e um status 200.

app.use("/", nameRouter);

const PORT = process.env.PORT || 3000;

// Este IF abaixo é só para meu caso de testes, não é necessário para uma aplicação real
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

export default app;
