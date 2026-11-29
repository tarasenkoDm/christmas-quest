import { Observable } from 'rxjs';
import { Task } from '../models/task.model';

export interface TaskRepository {
  /** Emits the current list of tasks whenever it changes. */
  tasks$: Observable<Task[]>;

  /** Retrieve all tasks, sorted by order ascending (drafts last). */
  getAll(): Task[];

  /** Retrieve a single task by ID. Returns undefined if not found. */
  getById(id: number): Task | undefined;

  /** Create a new task. Returns the created task with a generated ID. */
  create(task: Omit<Task, 'id'>): Task;

  /** Update an existing task. Throws if not found. */
  update(id: number, changes: Partial<Omit<Task, 'id'>>): Task;

  /** Delete a task by ID. */
  delete(id: number): void;

  /** Convert tasks assigned to a deleted user into drafts. */
  unassignByUserId(userId: number): void;

  /** Get tasks assigned to a specific user, sorted by order. */
  getByAssignedUserId(userId: number): Task[];

  /** Get draft tasks (assignedUserId is null), sorted by order. */
  getDrafts(): Task[];
}
