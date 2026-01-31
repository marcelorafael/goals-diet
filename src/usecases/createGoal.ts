import { GoalRepository } from "../repositories/GoalRepository";
import { Goal } from "../domain/Goal";

type Input = {
  title: string;
  startDate: Date;
};

export async function createGoal(
  repo: GoalRepository,
  input: Input
) {

  const goal: Goal = {
    id: crypto.randomUUID(),
    title: input.title,
    startDate: input.startDate,
    createdAt: new Date()
  };

  await repo.create(goal);
}
