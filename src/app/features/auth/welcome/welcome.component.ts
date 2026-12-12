import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { GameTimerService } from '../../../core/services/game-timer.service';
import { TaskRepositoryImpl } from '../../../core/repositories/task.repository';
import { ProgressRepositoryImpl } from '../../../core/repositories/progress.repository';
import { LoginFormComponent } from '../../../shared/components/login-form/login-form.component';

/**
 * Welcome page — SPEC §6.
 *
 * Guest: login form with username + password.
 * Logged in: "Welcome, {name}!" + Start (no progress) or Continue (has progress) button.
 * If the user has zero assigned tasks: "No quest tasks have been assigned to you yet."
 */
@Component({
  selector: 'app-welcome',
  imports: [LoginFormComponent],
  styleUrl: './welcome.component.scss',
  templateUrl: './welcome.component.html',
})
export class WelcomeComponent {
  private readonly auth = inject(AuthService);
  private readonly taskRepository = inject(TaskRepositoryImpl);
  private readonly progressRepository = inject(ProgressRepositoryImpl);
  private readonly gameTimer = inject(GameTimerService);
  private readonly router = inject(Router);

  protected readonly user = this.auth.currentUser.asReadonly();

  protected readonly hasTasks = computed(() => {
    const user = this.user();
    return !!user && this.taskRepository.getByAssignedUserId(user.id).length > 0;
  });

  private readonly progress = computed(() => {
    const user = this.user();
    return user ? this.progressRepository.getByUserId(user.id) : undefined;
  });

  /** Progress still on step 1 is treated as "not started" — Start simply restarts it. */
  protected readonly canContinue = computed(() => (this.progress()?.currentStep ?? 1) > 1);

  /** Start a new quest — SPEC §6: saves startedAt and navigates to /quest/1. */
  protected startQuest(): void {
    const user = this.user();
    if (!user) return;

    this.gameTimer.start();
    this.progressRepository.start(user.id);
    this.router.navigate(['/quest', 1]);
  }

  /** Continue existing quest — resumes at current step. */
  protected continueQuest(): void {
    const progress = this.progress();
    if (!progress) return;

    this.router.navigate(['/quest', progress.currentStep]);
  }
}
