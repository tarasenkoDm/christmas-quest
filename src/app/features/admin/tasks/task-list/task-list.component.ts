import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Task } from '../../../../core/models/task.model';
import { TruncatePipe } from '../../../../shared/pipes/truncate.pipe';
import { TaskRepositoryImpl } from '../../../../core/repositories/task.repository';
import { UserRepositoryImpl } from '../../../../core/repositories/user.repository';

/**
 * Admin TaskList — table of all tasks with filter, sort, and actions (SPEC §9.1).
 *
 * Columns: id, order (sortable), title, description, assigned user, timer,
 * hint1-3, count1-3, answer, actions (View/Edit/Delete).
 * Filter dropdown: All / each user / Drafts.
 * Long texts truncated to ~50 chars with "…".
 * Table scrolls horizontally on small screens.
 */
@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [RouterLink, TruncatePipe],
  styleUrl: './task-list.component.scss',
  templateUrl: './task-list.component.html',
})
export class TaskListComponent {
  readonly taskRepository = inject(TaskRepositoryImpl);
  readonly userRepository = inject(UserRepositoryImpl);

  /** All users for the filter dropdown and resolving assigned user names. */
  readonly users = computed(() => this.userRepository.getAll());

  /** Sort direction: 'asc' or 'desc'. */
  private _sortDirection = 'asc';

  /** Current filter value: 'all', 'drafts', or a user ID as string. */
  private _filter = 'all';

  /** Task being confirmed for deletion. */
  private _deleteConfirmTask: Task | null = null;

  /** Sort direction signal for template. */
  readonly sortDirection = computed(() => this._sortDirection);

  /**
   * Returns filtered and sorted tasks.
   * Drafts are always grouped at the end.
   */
  readonly filteredTasks = computed(() => {
    let tasks = this.taskRepository.getAll();

    // Apply filter
    if (this._filter === 'drafts') {
      tasks = tasks.filter((t) => t.assignedUserId === null);
    } else if (this._filter !== 'all') {
      const userId = Number(this._filter);
      tasks = tasks.filter((t) => t.assignedUserId === userId);
    }

    // Sort by order, drafts last
    return tasks.sort((a, b) => {
      const aDraft = a.assignedUserId === null ? 1 : 0;
      const bDraft = b.assignedUserId === null ? 1 : 0;
      if (aDraft !== bDraft) return aDraft - bDraft;
      return this._sortDirection === 'asc' ? a.order - b.order : b.order - a.order;
    });
  });

  /** Returns the delete task being confirmed. */
  deleteConfirmTask = computed(() => this._deleteConfirmTask);

  /** Resolve assigned user's username by task's assignedUserId. */
  getUserName(assignedUserId: number | null): string | null {
    if (assignedUserId === null) return null;
    const user = this.userRepository.getById(assignedUserId);
    return user?.username ?? null;
  }

  /** Toggle sort direction when Order header is clicked. */
  toggleSort(): void {
    this._sortDirection = this._sortDirection === 'asc' ? 'desc' : 'asc';
  }

  /** Handle filter dropdown change. */
  onFilterChange(event: Event): void {
    this._filter = (event.target as HTMLSelectElement).value;
  }

  /** Open delete confirmation modal for the given task. */
  confirmDelete(task: Task): void {
    this._deleteConfirmTask = task;
  }

  /** Close delete confirmation modal without deleting. */
  cancelDelete(): void {
    this._deleteConfirmTask = null;
  }

  /** Delete the confirmed task and close the modal. */
  deleteTask(): void {
    const task = this._deleteConfirmTask;
    if (task) {
      this.taskRepository.delete(task.id);
    }
    this._deleteConfirmTask = null;
  }

  /** Close modal when clicking backdrop. */
  onModalBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.cancelDelete();
    }
  }
}
