import { type Static, Type } from '@sinclair/typebox';
import { createInsertSchema } from 'drizzle-typebox';
import { monstersTable } from './schema';

export const rawCreateMonsterSchema = createInsertSchema(monstersTable);

export const ListMonstersQuerySchema = Type.Object({
  name: Type.Optional(Type.String()),
});

export const ReturnedMonsterListSchema = Type.Array(
  Type.Object({
    id: Type.Number(),
    name: Type.String(),
    health: Type.Number(),
    mana: Type.Number(),
    exp: Type.Number(),
    level: Type.Number(),
    is_on_a_mission: Type.Boolean(),
  })
);

export const ReturnedMonsterSchema = Type.Object({
  id: Type.Number(),
  name: Type.String(),
  health: Type.Number(),
  mana: Type.Number(),
  exp: Type.Number(),
  level: Type.Number(),
  is_on_a_mission: Type.Boolean(),
});

export const CreateMonsterSchema = Type.Object({
  monster: Type.Composite([
    Type.Pick(rawCreateMonsterSchema, [
      'name',
      'health',
      'mana',
      'exp',
      'level',
      'is_on_a_mission',
    ]),
  ]),
});

export const SendMonsterToMissionSchema = Type.Object({
  missionId: Type.Number(),
});

export type MonsterInDB = typeof monstersTable.$inferSelect;
export type CreateMonsterData = Static<typeof CreateMonsterSchema>['monster'];
export type MonsterToCreate = CreateMonsterData;
