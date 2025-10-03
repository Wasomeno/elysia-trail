import Elysia from 'elysia';
import { db } from '../../db';
import { MissionRepository } from './repository';
import { MissionService } from './service';

export const setupMission = () => {
  const missionRepository = new MissionRepository(db);
  const missionService = new MissionService(missionRepository);

  return new Elysia().state(() => ({
    missionService,
  }));
};
