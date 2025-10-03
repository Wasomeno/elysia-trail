import Elysia from 'elysia';
import { setupMission } from './module';
import {
  CreateMissionSchema,
  ListMissionQuerySchema,
  ReturnedMissionListSchema,
  ReturnedMissionSchema,
} from './types';
import { ReturnedMonsterListSchema } from '../monsters/types';

export const missionPlugin = new Elysia()
  .use(setupMission)
  .group('/missions', (app) =>
    app
      .get(
        '/',
        async ({ query, store }) => {
          const response = await store.missionService.getAll(query);
          return response;
        },
        {
          query: ListMissionQuerySchema,
          response: ReturnedMissionListSchema,
          detail: {
            summary: 'Get All Missions',
          },
        }
      )
      .get(
        '/:id',
        async ({ params, store }) =>
          store.missionService.getById(Number(params.id)),
        {
          response: ReturnedMissionSchema,
          detail: {
            summary: 'Get Mission By Id',
          },
        }
      )
      .post(
        '/',
        async ({ body, store }) => store.missionService.create(body.mission),
        {
          body: CreateMissionSchema,
          response: ReturnedMissionSchema,
          detail: {
            summary: 'Create Mission',
          },
        }
      )
      .put(
        '/:id',
        async ({ params, store, body }) =>
          store.missionService.update(Number(params.id), body.mission),
        {
          body: CreateMissionSchema,
          response: ReturnedMissionSchema,
          detail: {
            summary: 'Update Mission',
          },
        }
      )
  );
