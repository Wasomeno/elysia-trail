import { and, eq } from 'drizzle-orm';
import type { Database } from '../../db';
import { missionTable } from './schema';
import type { CreateMissionData } from './types';

export class MissionRepository {
  constructor(private readonly db: Database) {}

  async getAll(query?: { name?: string }) {
    const filters = [];

    if (query?.name) {
      filters.push(eq(missionTable.name, query.name));
    }

    return this.db
      .select()
      .from(missionTable)
      .where(and(...filters));
  }

  async getById(id: number) {
    return this.db
      .select()
      .from(missionTable)
      .where(eq(missionTable.id, id))
      .limit(1)
      .then((rows) => rows[0]);
  }

  async create(mission: CreateMissionData) {
    const results = await this.db
      .insert(missionTable)
      .values(mission)
      .returning();
    const newMission = results[0];

    return this.getById(newMission.id);
  }

  async update(id: number, mission: CreateMissionData) {
    return this.db
      .update(missionTable)
      .set(mission)
      .where(eq(missionTable.id, id));
  }
}
