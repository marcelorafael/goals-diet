import { Goal } from "../domain/Goal";

export interface GoalRepository {
  create(goal: Goal): Promise<void>;
  list(): Promise<Goal[]>;
  remove(id: string): Promise<void>;
}
