import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '../models/task.model';
import { TaskRepository } from './task.repository.interface';
import { toObservable } from '@angular/core/rxjs-interop';

const STORAGE_KEY = 'quest_tasks';

/**
 * localStorage-backed TaskRepository implementation.
 *
 * Provides CRUD operations for tasks, sorting by order ascending with drafts
 * (unassigned tasks) grouped at the end, and filtering by assigned user.
 * All state is exposed as a signal for reactive UI binding.
 */
@Injectable({
  providedIn: 'root',
})
export class TaskRepositoryImpl implements TaskRepository {
  private tasksSignal = signal<Task[]>(this.load());

  tasks$: Observable<Task[]> = toObservable(this.tasksSignal.asReadonly());
  // tasks$: Observable<Task[]> = this.tasksSignal.asReadonly().asObservable();

  private load(): Task[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private save(tasks: Task[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    this.tasksSignal.set(tasks);
  }

  private nextId(tasks: Task[]): number {
    return tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  }

  /** Sort tasks by order ascending, with drafts (null assignedUserId) always last. */
  private sortTasks(tasks: Task[]): Task[] {
    return [...tasks].sort((a, b) => {
      // Drafts always go to the end
      const aIsDraft = a.assignedUserId === null;
      const bIsDraft = b.assignedUserId === null;
      if (aIsDraft && !bIsDraft) return 1;
      if (!aIsDraft && bIsDraft) return -1;
      // Both assigned or both drafts: sort by order
      return a.order - b.order;
    });
  }

  getAll(): Task[] {
    return this.sortTasks(this.tasksSignal());
  }

  getById(id: number): Task | undefined {
    return this.tasksSignal().find((t) => t.id === id);
  }

  create(task: Omit<Task, 'id'>): Task {
    const tasks = this.tasksSignal();
    const newTask: Task = { ...task, id: this.nextId(tasks) };
    const updated = [...tasks, newTask];
    this.save(updated);
    return newTask;
  }

  update(id: number, changes: Partial<Omit<Task, 'id'>>): Task {
    const tasks = this.tasksSignal();
    const index = tasks.findIndex((t) => t.id === id);

    if (index === -1) {
      throw new Error(`Task with id ${id} not found.`);
    }

    const updatedTask: Task = { ...tasks[index], ...changes };
    const updated = [...tasks];
    updated[index] = updatedTask;
    this.save(updated);
    return updatedTask;
  }

  delete(id: number): void {
    const tasks = this.tasksSignal();
    const exists = tasks.some((t) => t.id === id);

    if (!exists) {
      throw new Error(`Task with id ${id} not found.`);
    }

    const updated = tasks.filter((t) => t.id !== id);
    this.save(updated);
  }

  unassignByUserId(userId: number): void {
    const tasks = this.tasksSignal();
    if (!tasks.some((task) => task.assignedUserId === userId)) return;

    this.save(tasks.map((task) =>
      task.assignedUserId === userId ? { ...task, assignedUserId: null } : task,
    ));
  }

  getByAssignedUserId(userId: number): Task[] {
    const assigned = this.tasksSignal().filter((t) => t.assignedUserId === userId);
    return this.sortTasks(assigned);
  }

  getDrafts(): Task[] {
    const drafts = this.tasksSignal().filter((t) => t.assignedUserId === null);
    return this.sortTasks(drafts);
  }
}
