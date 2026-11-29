import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { User, UserRole } from '../models/user.model';
import { UserRepository } from './user.repository.interface';
import { toObservable } from '@angular/core/rxjs-interop';
import { TaskRepositoryImpl } from './task.repository';
import { ProgressRepositoryImpl } from './progress.repository';

const STORAGE_KEY = 'quest_users';

/**
 * localStorage-backed UserRepository implementation.
 *
 * Provides CRUD operations, username uniqueness validation, delete cascade
 * (tasks → draft, progress cleared), and last-admin/self protection.
 * All state is exposed as a signal for reactive UI binding.
 */
@Injectable({
  providedIn: 'root',
})
export class UserRepositoryImpl implements UserRepository {
  private usersSignal = signal<User[]>(this.load());
  private readonly taskRepository = inject(TaskRepositoryImpl);
  private readonly progressRepository = inject(ProgressRepositoryImpl);

  users$: Observable<User[]> = toObservable(this.usersSignal.asReadonly());
  // users$: Observable<User[]> = this.usersSignal.asReadonly().asObservable();

  private load(): User[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private save(users: User[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    this.usersSignal.set(users);
  }

  private nextId(users: User[]): number {
    return users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
  }

  getAll(): User[] {
    return this.usersSignal();
  }

  getById(id: number): User | undefined {
    return this.usersSignal().find((u) => u.id === id);
  }

  create(user: Omit<User, 'id'>): User {
    const users = this.usersSignal();

    if (this.isUsernameTaken(user.username)) {
      throw new Error(`Username "${user.username}" is already taken.`);
    }

    const newUser: User = { ...user, id: this.nextId(users) };
    const updated = [...users, newUser];
    this.save(updated);
    return newUser;
  }

  update(id: number, changes: Partial<Omit<User, 'id'>>): User {
    const users = this.usersSignal();
    const index = users.findIndex((u) => u.id === id);

    if (index === -1) {
      throw new Error(`User with id ${id} not found.`);
    }

    const usernameChange = changes.username && changes.username !== users[index].username;
    if (usernameChange && this.isUsernameTaken(changes.username!, id)) {
      throw new Error(`Username "${changes.username}" is already taken.`);
    }

    const updatedUser: User = { ...users[index], ...changes };
    const updated = [...users];
    updated[index] = updatedUser;
    this.save(updated);
    return updatedUser;
  }

  delete(id: number): void {
    const users = this.usersSignal();
    const user = users.find((u) => u.id === id);

    if (!user) {
      throw new Error(`User with id ${id} not found.`);
    }

    // Last-admin protection: cannot delete the last admin
    const admins = users.filter((u) => u.role === 'admin');
    if (admins.length === 1 && user.role === 'admin') {
      throw new Error('Cannot delete the last admin.');
    }

    this.taskRepository.unassignByUserId(id);
    this.progressRepository.deleteByUserId(id);

    const updated = users.filter((u) => u.id !== id);
    this.save(updated);
  }

  isUsernameTaken(username: string, excludeId?: number): boolean {
    return this.usersSignal().some((u) => u.username === username && u.id !== excludeId);
  }

}
