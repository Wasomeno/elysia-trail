import { Elysia } from 'elysia';
import { setupApp } from './app';

const app = new Elysia()
  .use(setupApp)
  .get('/', ({ redirect }) => {
    redirect('/swagger');
  })
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
