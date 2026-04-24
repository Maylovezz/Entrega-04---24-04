import { int, text, sqliteTable } from 'drizzle-orm/sqlite-core';

export const noticias = sqliteTable('noticias', {
  id:     int('id').primaryKey({ autoIncrement: true }),
  titulo: text('titulo').notNull(),
  texto:  text('texto').notNull(),
});