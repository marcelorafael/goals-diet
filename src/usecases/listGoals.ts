import { GoalRepository } from "../repositories/GoalRepository";

export async function listGoals(repo: GoalRepository) {
  return repo.list();
}
