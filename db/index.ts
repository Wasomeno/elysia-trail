import 'dotenv/config';

import { drizzle } from 'drizzle-orm/postgres-js';
import { monstersTable } from '../src/monsters/schema';
import postgres from 'postgres';

export const queryClient = postgres(process.env.DATABASE_URL as string);

export const db = drizzle(queryClient, {
  schema: { ...monstersTable },
});

export type Database = typeof db;
