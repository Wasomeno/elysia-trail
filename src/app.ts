import Elysia from 'elysia';
import { monstersPlugin } from './monsters/plugin';
import swagger from '@elysiajs/swagger';
import { missionPlugin } from './missions/plugin';

export const setupApp = () => {
  return new Elysia()
    .use(
      swagger({
        documentation: {
          info: {
            title: 'Monsters API',
            version: '1.0.0',
            description: 'API for managing monsters',
          },
          components: {
            securitySchemes: {
              tokenAuth: {
                type: 'apiKey',
                description: 'Prefix the token with "Token", e.g. "Token xxxx"',
                in: 'header',
                name: 'Authorization',
              },
            },
          },
        },
        exclude: ['/'],
        swaggerOptions: {
          persistAuthorization: true,
        },
      })
    )
    .group('/api', (app) => app.use(monstersPlugin).use(missionPlugin));
};
