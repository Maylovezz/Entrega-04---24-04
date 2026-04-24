import express from 'express';
import cors from 'cors';
import noticiasRouter from './routes/noticias';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use('/noticias', noticiasRouter);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});