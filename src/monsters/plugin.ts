import Elysia from 'elysia';
import { setupMonsters } from './module';
import {
  CreateMonsterSchema,
  ListMonstersQuerySchema,
  ReturnedMonsterListSchema,
  ReturnedMonsterSchema,
  SendMonsterToMissionSchema,
} from './types';

export const monstersPlugin = new Elysia()
  .use(setupMonsters)
  .group('/monsters', (app) =>
    app
      .get(
        '/',
        async ({ query, store }) => {
          const response = await store.monsterService.getAll(query);
          return response;
        },
        {
          query: ListMonstersQuerySchema,
          response: ReturnedMonsterListSchema,
          detail: {
            summary: 'Get All Monsters',
          },
        }
      )
      .get(
        '/:id',
        async ({ params, store }) =>
          store.monsterService.getById(Number(params.id)),
        {
          response: ReturnedMonsterSchema,
          detail: {
            summary: 'Get Monster By Id',
          },
        }
      )
      .post(
        '/',
        async ({ body, store }) => store.monsterService.create(body.monster),
        {
          body: CreateMonsterSchema,
          response: ReturnedMonsterSchema,
          detail: {
            summary: 'Create Monster',
          },
        }
      )
      .put(
        '/:id',
        async ({ params, store, body }) =>
          store.monsterService.update(Number(params.id), body.monster),
        {
          body: CreateMonsterSchema,
          response: ReturnedMonsterSchema,
          detail: {
            summary: 'Update Monster',
          },
        }
      )
      .put(
        '/:id/send-to-mission',
        async ({ params, store, body }) => {
          const monsterId = Number(params.id);
          const missionId = body.missionId;
          return await store.monsterService.sendMonsterToMission(
            missionId,
            monsterId
          );
        },
        {
          body: SendMonsterToMissionSchema,
          response: ReturnedMonsterSchema,
          detail: {
            summary: 'Send Monster To Mission',
          },
        }
      )
  );
