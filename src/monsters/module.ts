import Elysia from "elysia";
import { db } from "../../db";
import { MonsterRepository } from "./repository";
import { MonsterService } from "./service";

export const setupMonsters = () => {
  const monsterRepository = new MonsterRepository(db);
  const monsterService = new MonsterService(monsterRepository);

  return new Elysia().state(() => ({
    monsterService,
  }))
}
