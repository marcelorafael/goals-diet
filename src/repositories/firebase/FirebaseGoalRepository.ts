import { GoalRepository } from "../GoalRepository";
import { Goal } from "../../domain/Goal";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  Timestamp
} from "firebase/firestore";

import { db } from "./firebase";

export class FirebaseGoalRepository implements GoalRepository {

  private collectionRef = collection(db, "goals");

  async create(goal: Goal): Promise<void> {

    await addDoc(this.collectionRef, {
      title: goal.title,
      startDate: Timestamp.fromDate(goal.startDate),
      createdAt: Timestamp.fromDate(goal.createdAt)
    });
  }

  async list(): Promise<Goal[]> {

    const snapshot = await getDocs(this.collectionRef);

    return snapshot.docs.map(d => ({
      id: d.id,
      title: d.data().title,
      startDate: d.data().startDate.toDate(),
      createdAt: d.data().createdAt.toDate()
    }));
  }

  async remove(id: string): Promise<void> {
    await deleteDoc(doc(db, "goals", id));
  }

}
