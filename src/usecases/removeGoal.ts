import { GoalRepository } from "../repositories/GoalRepository";

export async function removeGoal(
  repo: GoalRepository,
  id: string
) {
  await repo.remove(id);
}
