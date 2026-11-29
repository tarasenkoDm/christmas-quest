import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ProgressRepositoryImpl } from '../repositories/progress.repository';
import { TaskRepositoryImpl } from '../repositories/task.repository';

/**
 * QuestGuard enforces the quest step progression.
 *
 * - Only the current step is accessible; any other step redirects to the current step.
 * - If the player has no progress (hasn't started), redirects to `/`.
 * - If the player has completed all tasks, redirects to `/quest/complete`.
 * - No skipping ahead, no going back.
 *
 * Used on `/quest/:step` routes.
 */
export const QuestGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth = inject(AuthService);
  const progressRepo: ProgressRepositoryImpl = inject(ProgressRepositoryImpl);
  const taskRepo: TaskRepositoryImpl = inject(TaskRepositoryImpl);
  const router = inject(Router);
  const user = auth.currentUser();
  if (!user) {
    return router.parseUrl('/');
  }

  const progress = progressRepo.getByUserId(user.id);
  if (!progress || !progress.startedAt) {
    // Quest not started yet — redirect to welcome page
    return router.parseUrl('/');
  }

  // Get all tasks assigned to this user
  const tasks = taskRepo.getByAssignedUserId(user.id);
  if (tasks.length === 0) {
    // No tasks assigned — redirect to welcome page
    return router.parseUrl('/');
  }

  const currentStep = progress.currentStep;
  const requestedStep = Number(route.params['step']);

  // If currentStep exceeds total tasks, the quest is complete
  if (currentStep > tasks.length) {
    return router.parseUrl('/quest/complete');
  }

  // Allow access only to the current step
  if (!Number.isNaN(requestedStep) && requestedStep !== currentStep) {
    // Redirect to the current step
    return router.parseUrl(`/quest/${currentStep}`);
  }

  return true;
};
