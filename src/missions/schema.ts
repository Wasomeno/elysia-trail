import { relations } from 'drizzle-orm';
import { integer, pgTable, varchar } from 'drizzle-orm/pg-core';
import { monstersTable } from '../monsters/schema';

export const missionTable = pgTable('missions', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  minimum_level: integer().notNull(),
  duration: integer().notNull(),
  health: integer().notNull(),
  mana: integer().notNull(),
  exp: integer().notNull(),
});

export const missionRelation = relations(missionTable, ({ many }) => ({
  monsters: many(monstersTable, {
    relationName: 'monstersOnMission',
  }),
}));
