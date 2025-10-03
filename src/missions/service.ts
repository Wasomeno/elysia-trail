import type { MissionRepository } from './repository';
import type { MissionInDB, MissionToCreate } from './types';

export class MissionService {
  constructor(private missionRepository: MissionRepository) {}

  async getAll(query: { name?: string }) {
    return this.missionRepository.getAll(query);
  }

  async getById(id: number) {
    return this.missionRepository.getById(id);
  }

  async create(mission: MissionToCreate) {
    const createdMission = await this.missionRepository.create(mission);
    if (!createdMission) {
      throw new Error('Failed to create mission');
    }

    return this.generateMissionResponse(createdMission);
  }

  async update(id: number, mission: MissionToCreate) {
    await this.missionRepository.update(id, mission);
    return this.generateMissionResponse(
      await this.missionRepository.getById(id)
    );
  }

  async generateMissionResponse(mission: MissionInDB): Promise<MissionInDB> {
    return {
      id: mission.id,
      minimum_level: mission.minimum_level,
      duration: mission.duration,
      exp: mission.exp,
      mana: mission.mana,
      health: mission.health,
      name: mission.name,
    };
  }
}
