import type { MonsterRepository } from './repository';
import type { MonsterInDB, MonsterToCreate } from './types';

export class MonsterService {
  constructor(private monsterRepository: MonsterRepository) {}

  async getAll(query: { name?: string }) {
    return this.monsterRepository.getAll(query);
  }

  async getById(id: number) {
    return this.monsterRepository.getById(id);
  }

  async create(monster: MonsterToCreate) {
    const createdMonster = await this.monsterRepository.create(monster);
    if (!createdMonster) {
      throw new Error('Failed to create monster');
    }

    return this.generateMonsterResponse(createdMonster);
  }

  async update(id: number, monster: MonsterToCreate) {
    await this.monsterRepository.update(id, monster);
    return this.generateMonsterResponse(
      await this.monsterRepository.getById(id)
    );
  }

  async sendMonsterToMission(id: number, monsterId: number) {
    const monster = await this.monsterRepository.getById(monsterId);
    if (!monster) {
      throw new Error('Monster not found');
    }

    if (monster.is_on_a_mission) {
      throw new Error('Monster is already on a mission');
    }

    await this.monsterRepository.sendMonsterToMission(id, monsterId);
    return this.generateMonsterResponse(
      await this.monsterRepository.getById(monsterId)
    );
  }

  async generateMonsterResponse(monster: MonsterInDB): Promise<MonsterInDB> {
    return {
      id: monster.id,
      level: monster.level,
      is_on_a_mission: monster.is_on_a_mission,
      exp: monster.exp,
      mission_id: monster.mission_id,
      mana: monster.mana,
      health: monster.health,
      name: monster.name,
    };
  }
}
