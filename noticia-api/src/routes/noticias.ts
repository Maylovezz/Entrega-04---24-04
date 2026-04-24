//Mudando o SQLITE para o Drizzle. Ou seja, Trocando o SQL PURO para o DRIZZLE

import { Router, Request, Response } from 'express';
import { db } from '../db';
import { noticias } from '../db/schema';
import { eq } from 'drizzle-orm';

const router = Router();

// GET /noticias → lista todas
router.get('/', async (req: Request, res: Response) => {
  const todas = await db.select().from(noticias);
  res.json(todas);
});

// GET /noticias/:id → busca uma
router.get('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const noticia = await db.select().from(noticias).where(eq(noticias.id, Number(id)));
  if (!noticia.length) {
     res.status(404).json({ erro: 'Não encontrada' });
     return;
  }
  res.json(noticia[0]);
});

// POST /noticias → cria uma nova
router.post('/', async (req: Request, res: Response) => {
  const { titulo, texto } = req.body;
  const nova = await db.insert(noticias).values({ titulo, texto }).returning();
  res.status(201).json(nova[0]);
});

// PUT /noticias/:id → edita uma
router.put('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const { titulo, texto } = req.body;
  await db.update(noticias).set({ titulo, texto }).where(eq(noticias.id, Number(id)));
  res.json({ mensagem: 'Notícia atualizada!' });
});

// DELETE /noticias/:id → apaga uma
router.delete('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  await db.delete(noticias).where(eq(noticias.id, Number(id)));
  res.json({ mensagem: 'Notícia apagada!' });
});

export default router;