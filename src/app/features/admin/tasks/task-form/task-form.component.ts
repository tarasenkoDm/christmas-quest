import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { applyEach, form, FormField, FormRoot, min, required } from '@angular/forms/signals';
import { Task } from '../../../../core/models/task.model';
import { TaskRepositoryImpl } from '../../../../core/repositories/task.repository';
import { UserRepositoryImpl } from '../../../../core/repositories/user.repository';

type TaskFormModel = Omit<Task, 'id' | 'assignedUserId'> & { assignedUserId: string };

/**
 * Admin TaskForm — create and edit tasks (SPEC §9.1).
 *
 * Signal form with fields: title, description, answers (dynamic list),
 * timerMinutes, hints (dynamic, max 3 with text + timerMinutes), assigned user
 * dropdown (null = draft), and order. Supports both create and edit modes.
 */
@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormField, FormRoot, RouterLink],
  styleUrl: './task-form.component.scss',
  templateUrl: './task-form.component.html',
})
export class TaskFormComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly taskRepository = inject(TaskRepositoryImpl);
  readonly userRepository = inject(UserRepositoryImpl);

  /** All users for the assigned user dropdown. */
  readonly users = computed(() => this.userRepository.getAll());

  /** Whether this form is in edit mode (route has :id). */
  readonly isEdit = computed(() => {
    const id = this.route.snapshot.paramMap.get('id');
    return id !== null;
  });

  /** The existing task being edited, if any. */
  private readonly existingTask = computed(() => {
    const id = this.route.snapshot.paramMap.get('id');
    if (id === null) return null;
    return this.taskRepository.getById(Number(id)) ?? null;
  });

  /** The signal model for creating/editing a task. */
  readonly taskModel = signal<TaskFormModel>({
    title: '',
    description: '',
    timerMinutes: 1,
    order: 1,
    assignedUserId: '',
    answers: [],
    hints: [],
  });

  /** Signal form for the task model. */
  readonly taskForm = form(this.taskModel, (path) => {
    required(path.title);
    required(path.description);
    required(path.timerMinutes);
    min(path.timerMinutes, 0.25);
    required(path.order);
    min(path.order, 1);
    applyEach(path.answers, (answer) => required(answer));
    applyEach(path.hints, (hint) => min(hint.timerMinutes, 1));
  });

  constructor() {
    // Pre-fill form when editing an existing task.
    const task = this.existingTask();
    if (task) {
      this.taskModel.set({
        title: task.title,
        description: task.description,
        timerMinutes: task.timerMinutes,
        order: task.order,
        assignedUserId: task.assignedUserId?.toString() ?? '',
        answers: [...task.answers],
        hints: task.hints.map((hint) => ({ ...hint })),
      });
    } else {
      // Create mode: add one empty answer and one empty hint by default.
      this.addAnswer();
      this.addHint();
    }
  }

  /** Add a new answer input field. */
  addAnswer(): void {
    this.taskModel.update((model) => ({ ...model, answers: [...model.answers, ''] }));
  }

  /** Remove an answer input field by index. */
  removeAnswer(index: number): void {
    if (this.taskModel().answers.length > 1) {
      this.taskModel.update((model) => ({
        ...model,
        answers: model.answers.filter((_, answerIndex) => answerIndex !== index),
      }));
    }
  }

  /** Add a new hint group (text + timer). */
  addHint(): void {
    if (this.taskModel().hints.length < 3) {
      this.taskModel.update((model) => ({
        ...model,
        hints: [...model.hints, { text: '', timerMinutes: 1 }],
      }));
    }
  }

  /** Remove a hint group by index. */
  removeHint(index: number): void {
    this.taskModel.update((model) => ({
      ...model,
      hints: model.hints.filter((_, hintIndex) => hintIndex !== index),
    }));
  }

  /** Handle form submission — create or update the task. */
  onSubmit(): void {
    if (this.taskForm().invalid()) return;

    const { title, description, timerMinutes, order, assignedUserId, answers: answerValues, hints: hintValues } =
      this.taskModel();

    // Filter out empty answers
    const answers = answerValues.filter((a) => a.trim() !== '');
    // Filter out empty hints
    const hints = hintValues.filter((h) => h.text.trim() !== '');

    const taskData: Omit<Task, 'id'> = {
      title,
      description,
      answers,
      timerMinutes,
      hints,
      assignedUserId: assignedUserId === '' ? null : Number(assignedUserId),
      order,
    };

    if (this.isEdit()) {
      const id = Number(this.route.snapshot.paramMap.get('id'));
      this.taskRepository.update(id, taskData);
    } else {
      this.taskRepository.create(taskData);
    }

    this.router.navigate(['/admin/tasks']);
  }
}
