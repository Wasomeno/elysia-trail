import { and, eq } from 'drizzle-orm';
import type { Database } from '../../db';
import { monstersTable } from './schema';
import type { MonsterToCreate } from './types';
import { missionTable } from '../missions/schema';

export class MonsterRepository {
  constructor(private readonly db: Database) {}

  getAll(query: { name?: string }) {
    const filters = [];
    if (query.name) {
      filters.push(eq(monstersTable.name, query.name));
    }
    return this.db
      .select()
      .from(monstersTable)
      .where(and(...filters));
  }

  async getById(id: number) {
    return this.db
      .select()
      .from(monstersTable)
      .where(eq(monstersTable.id, id))
      .limit(1)
      .then((rows) => rows[0]);
  }

  async create(monster: MonsterToCreate) {
    const results = await this.db
      .insert(monstersTable)
      .values(monster)
      .returning();
    const newMonster = results[0];
    return this.getById(newMonster.id);
  }

  async update(id: number, monster: MonsterToCreate) {
    await this.db
      .update(monstersTable)
      .set(monster)
      .where(eq(monstersTable.id, id));
  }

  async sendMonsterToMission(id: number, monsterId: number) {
    return this.db
      .update(monstersTable)
      .set({
        mission_id: id,
        is_on_a_mission: true,
      })
      .where(eq(monstersTable.id, monsterId))
      .returning();
  }
}
