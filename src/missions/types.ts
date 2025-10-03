import { createInsertSchema } from 'drizzle-typebox';
import { missionTable } from './schema';
import { type Static, Type } from '@sinclair/typebox';

export const rawCreateMissionSchema = createInsertSchema(missionTable);

export const ListMissionQuerySchema = Type.Object({
  name: Type.Optional(Type.String()),
});

export const ReturnedMissionSchema = Type.Object({
  id: Type.Number(),
  name: Type.String(),
  health: Type.Number(),
  mana: Type.Number(),
  exp: Type.Number(),
  duration: Type.Number(),
  minimum_level: Type.Number(),
});

export const ReturnedMissionListSchema = Type.Array(ReturnedMissionSchema);

export const CreateMissionSchema = Type.Object({
  mission: Type.Composite([
    Type.Pick(rawCreateMissionSchema, [
      'name',
      'health',
      'mana',
      'exp',
      'minimum_level',
      'duration',
    ]),
  ]),
});

export type MissionInDB = typeof missionTable.$inferSelect;
export type CreateMissionData = Static<typeof CreateMissionSchema>['mission'];
export type MissionToCreate = CreateMissionData;
