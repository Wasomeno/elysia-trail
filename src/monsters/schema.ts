import { relations } from 'drizzle-orm';
import { boolean, integer, pgTable, varchar } from 'drizzle-orm/pg-core';
import { missionTable } from '../missions/schema';

export const monstersTable = pgTable('monsters', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  health: integer().notNull(),
  mana: integer().notNull(),
  exp: integer().notNull(),
  level: integer().notNull(),
  mission_id: integer(),
  is_on_a_mission: boolean().notNull(),
});

export const monsterRelation = relations(monstersTable, ({ one }) => ({
  mission: one(missionTable, {
    fields: [monstersTable.mission_id],
    references: [missionTable.id],
    relationName: 'monstersOnMission',
  }),
}));
