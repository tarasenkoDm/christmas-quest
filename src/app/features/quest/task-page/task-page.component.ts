import {
  Component,
  computed,
  effect,
  inject,
  OnDestroy,
  signal,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { TimerService } from '../../../core/services/timer.service';
import { TaskRepositoryImpl } from '../../../core/repositories/task.repository';
import { ProgressRepositoryImpl } from '../../../core/repositories/progress.repository';
import { TimerDisplayComponent } from '../../../shared/components/timer-display/timer-display.component';
import { HintCardComponent } from '../../../shared/components/hint-card/hint-card.component';
import { AnswerOverlayComponent } from '../../../shared/components/answer-overlay/answer-overlay.component';

/**
 * TaskPage — the main gameplay screen (SPEC §7).
 *
 * Displays "Task N of M", title, description, countdown timer,
 * hint cards that appear as timer expires, answer input, and
 * correct/wrong answer overlays.
 */
@Component({
  selector: 'app-task-page',
  standalone: true,
  imports: [FormsModule, TimerDisplayComponent, HintCardComponent, AnswerOverlayComponent],
  styleUrl: './task-page.component.scss',
  templateUrl: './task-page.component.html',
})
export class TaskPageComponent implements OnDestroy {
  readonly auth = inject(AuthService);
  readonly taskRepository = inject(TaskRepositoryImpl);
  readonly progressRepository = inject(ProgressRepositoryImpl);
  readonly timerService = inject(TimerService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  // Answer input
  answerInput = '';

  // Overlay state: 'none' | 'correct' | 'wrong'
  overlay = signal<'none' | 'correct' | 'wrong'>('none');

  // Wrong answer flag for red border
  wrongAnswer = signal(false);

  // Overlay timer reference
  private overlayTimer: ReturnType<typeof setTimeout> | null = null;

  // ---- Computed signals ----

  /** Current step from route params. */
  currentStep = computed(() => {
    const step = this.route.snapshot.paramMap.get('step');
    return step ? Number(step) : 1;
  });

  /** All tasks assigned to the current user, sorted by order. */
  assignedTasks = computed(() => {
    const user = this.auth.currentUser();
    if (!user) return [];
    return this.taskRepository.getByAssignedUserId(user.id);
  });

  /** Total number of assigned tasks. */
  totalTasks = computed(() => this.assignedTasks().length);

  /** The current task based on the step (1-based index). */
  currentTask = computed(() => {
    const tasks = this.assignedTasks();
    const step = this.currentStep();
    return tasks[step - 1] ?? null;
  });

  /** Whether the answer has been revealed (timer expired). */
  answerRevealed = computed(() => {
    return this.timerService.isExpired();
  });

  /** The revealed answer (first answer in the answers list). */
  revealedAnswer = computed(() => {
    const task = this.currentTask();
    return task?.answers?.[0] ?? '';
  });

  /** Hints revealed based on timer expiry. */
  revealedHints = computed(() => {
    const task = this.currentTask();
    if (!task || !task.hints?.length) return [];
    // When timer is expired, all hints are revealed.
    // During gameplay, hints are revealed progressively.
    // For now, reveal all hints when timer expires.
    if (this.timerService.isExpired()) {
      return task.hints;
    }
    return [];
  });

  /** Whether any overlay is currently visible. */
  overlayVisible = computed(() => this.overlay() !== 'none');

  // ---- Effects ----

  /** Start the timer when the current task loads. */
  private readonly timerEffect = effect(() => {
    const task = this.currentTask();
    if (task) {
      this.timerService.reset();
      this.timerService.start(task);
      this.answerInput = '';
      this.wrongAnswer.set(false);
    }
  });

  // ---- Methods ----

  /** Handle input change — clear wrong answer border on typing. */
  onInputChange(_value: string): void {
    if (this.wrongAnswer()) {
      this.wrongAnswer.set(false);
    }
  }

  /** Submit the current answer. */
  submitAnswer(): void {
    if (!this.answerInput.trim()) return;
    if (this.overlayVisible()) return;

    const task = this.currentTask();
    if (!task) return;

    const input = this.answerInput.trim().toLowerCase();
    const isCorrect = task.answers.some(
      (a) => a.trim().toLowerCase() === input
    );

    if (isCorrect) {
      this.handleCorrectAnswer();
    } else {
      this.handleWrongAnswer();
    }
  }

  /** Handle correct answer — show overlay, advance progress. */
  private handleCorrectAnswer(): void {
    this.overlay.set('correct');
    this.timerService.reset();

    this.clearOverlayTimer();
    this.overlayTimer = setTimeout(() => {
      this.clearOverlayTimer();
      this.overlay.set('none');

      const user = this.auth.currentUser();
      if (!user) return;

      const progress = this.progressRepository.getByUserId(user.id);
      if (!progress) return;

      const totalTasks = this.totalTasks();

      if (progress.currentStep >= totalTasks) {
        // Quest complete
        this.progressRepository.complete(user.id);
        this.router.navigate(['/quest/complete']);
      } else {
        // Advance to next step
        this.progressRepository.advanceStep(user.id);
        const updatedProgress = this.progressRepository.getByUserId(user.id);
        if (updatedProgress) {
          this.router.navigate(['/quest', updatedProgress.currentStep]);
        }
      }
    }, 2000);
  }

  /** Handle wrong answer — show overlay, keep timer running. */
  private handleWrongAnswer(): void {
    this.wrongAnswer.set(true);
    this.overlay.set('wrong');

    this.clearOverlayTimer();
    this.overlayTimer = setTimeout(() => {
      this.clearOverlayTimer();
      this.overlay.set('none');
    }, 1500);
  }

  /** Clear the overlay timer. */
  private clearOverlayTimer(): void {
    if (this.overlayTimer !== null) {
      clearTimeout(this.overlayTimer);
      this.overlayTimer = null;
    }
  }

  /** Cleanup on destroy. */
  ngOnDestroy(): void {
    this.clearOverlayTimer();
    this.timerService.reset();
  }
}
