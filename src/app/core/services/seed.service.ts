import { Injectable, inject } from '@angular/core';
import { SEED_USERS, SEED_TASKS } from '../seed-data';
import { UserRepositoryImpl } from '../repositories/user.repository';
import { TaskRepositoryImpl } from '../repositories/task.repository';

/**
 * SeedService populates localStorage with seed data on first app launch.
 *
 * Checks whether the user and task stores are empty. If so, creates the
 * seed users (admin, alice, bob) and Christmas-themed tasks via the
 * repository interfaces so that auto-generated IDs are handled correctly.
 *
 * Call `seedIfNeeded()` once during app initialization (e.g., in `app.config.ts`
 * app initializer).
 */
@Injectable({ providedIn: 'root' })
export class SeedService {
  private readonly userRepo = inject(UserRepositoryImpl);
  private readonly taskRepo = inject(TaskRepositoryImpl);

  /**
   * Seeds the data stores only if they are empty.
   * Safe to call multiple times — subsequent calls are no-ops.
   */
  seedIfNeeded(): void {
    const users = this.userRepo.getAll();
    const tasks = this.taskRepo.getAll();

    // Only seed if both stores are empty
    if (users.length === 0 && tasks.length === 0) {
      this.seedUsers();
      this.seedTasks();
    }
  }

  /** Force re-seed, clearing existing data first. Useful for development/reset. */
  forceSeed(): void {
    // Clear localStorage keys
    localStorage.removeItem('quest_users');
    localStorage.removeItem('quest_tasks');
    localStorage.removeItem('quest_progress');

    this.seedUsers();
    this.seedTasks();
  }

  private seedUsers(): void {
    for (const user of SEED_USERS) {
      this.userRepo.create(user);
    }
  }

  private seedTasks(): void {
    for (const task of SEED_TASKS) {
      this.taskRepo.create(task);
    }
  }
}
