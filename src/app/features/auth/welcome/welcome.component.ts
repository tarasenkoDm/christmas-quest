import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { GameTimerService } from '../../../core/services/game-timer.service';
import { TaskRepositoryImpl } from '../../../core/repositories/task.repository';
import { ProgressRepositoryImpl } from '../../../core/repositories/progress.repository';
import { LoginFormComponent } from '../../../shared/components/login-form/login-form.component';
import { SeedService } from '../../../core/services/seed.service';
import { Progress } from '../../../core/models/progress.model';

/**
 * Welcome page — SPEC §6.
 *
 * Guest: login form with username + password.
 * Logged in: "Welcome, {name}!" + Start (no progress) or Continue (has progress) button.
 * If the user has zero assigned tasks: "No quest tasks have been assigned to you yet."
 */
@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [LoginFormComponent],
  styleUrl: './welcome.component.scss',
  templateUrl: './welcome.component.html',
})
export class WelcomeComponent {
  readonly auth = inject(AuthService);
  readonly taskRepository = inject(TaskRepositoryImpl);
  readonly progressRepository = inject(ProgressRepositoryImpl);
  readonly gameTimer = inject(GameTimerService);
  private readonly router = inject(Router);

  readonly seedService = inject(SeedService);

  constructor() {
    this.seedService.seedIfNeeded();
  }

  // Computed: does the current user have assigned tasks?
  hasTasks = computed(() => {
    const user = this.auth.currentUser();
    if (!user) return false;
    return this.taskRepository.getByAssignedUserId(user.id).length > 0;
  });

  // Computed: does the current user have existing progress?
  hasProgress = computed(() => {
    const user = this.auth.currentUser();
    if (!user) return false;

    const userProgress = this.progressRepository.getByUserId(user.id);
    console.log('userProgress = ', userProgress);
    if (userProgress && userProgress.currentStep === 1) return undefined;
    return this.progressRepository.getByUserId(user.id) !== undefined;
  });

  /** Handle login success event from LoginFormComponent. */
  onLoginSuccess(): void {
    // AuthService already updated the currentUser signal;
    // the template will re-render automatically.
  }

  /** Start a new quest — SPEC §6: saves startedAt and navigates to /quest/1. */
  startQuest(): void {
    const user = this.auth.currentUser();
    if (!user) return;

    // Start the hidden game timer
    this.gameTimer.start();

    // Create progress record
    this.progressRepository.start(user.id);

    this.router.navigate(['/quest', 1]);
  }

  /** Continue existing quest — resumes at current step. */
  continueQuest(): void {
    const user = this.auth.currentUser();
    const progress = this.progressRepository.getByUserId(user?.id ?? -1);
    if (!user || !progress) return;

    this.router.navigate(['/quest', progress.currentStep]);
  }
}
