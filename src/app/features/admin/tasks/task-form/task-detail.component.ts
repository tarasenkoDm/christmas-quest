import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TaskRepositoryImpl } from '../../../../core/repositories/task.repository';
import { UserRepositoryImpl } from '../../../../core/repositories/user.repository';

/**
 * Admin TaskDetail — read-only full view of a single task (SPEC §9.1).
 *
 * Displays all task fields: id, order, title, description, assigned user,
 * timer, hints with their timers, answers, and an Edit button.
 * Accessed via `/admin/tasks/:id` route.
 */
@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './task-detail.component.scss',
  templateUrl: '../task-detail/task-detail.component.html',
})
export class TaskDetailComponent {
  readonly taskRepository = inject(TaskRepositoryImpl);
  readonly userRepository = inject(UserRepositoryImpl);
  private readonly route = inject(ActivatedRoute);

  /** The task being viewed, resolved from the route parameter. */
  readonly task = computed(() => {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    return this.taskRepository.getById(id) ?? null;
  });

  /** Resolves the assigned user's username. */
  readonly userName = computed(() => {
    const assignedUserId: number | null = this.task()?.assignedUserId || null;
    if (assignedUserId === null) return null;
    const user = this.userRepository.getById(assignedUserId);
    return user?.username ?? null;
  });
}
