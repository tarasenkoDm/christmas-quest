import {
  Component,
  computed,
  effect,
  inject,
  OnDestroy,
  signal,
  untracked,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { TaskRepositoryImpl } from '../../../core/repositories/task.repository';
import { ProgressRepositoryImpl } from '../../../core/repositories/progress.repository';
import { TimerDisplayComponent } from '../../../shared/components/timer-display/timer-display.component';
import { HintCardComponent } from '../../../shared/components/hint-card/hint-card.component';
import { AnswerOverlayComponent } from '../../../shared/components/answer-overlay/answer-overlay.component';
import { Hint } from '../../../core/models/task.model';
import { TimerConfig } from '../../../core/models/timer-config.model';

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
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  /** Current countdown; null until the task is loaded. */
  timerConfig = signal<TimerConfig | null>(null);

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
  currentStep = signal<number>(0);

  /** Current timer substep
   * for the current task question = 0.
   * for the hints = 1 || 2 || 3*/
  timerSubstep = signal<number>(0);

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
    return tasks[step - 1];
  });

  /** Whether the answer has been revealed (timer expired). */
  answerRevealed = signal<boolean>(false);

  /** The revealed answer (first answer in the answers list). */
  revealedAnswer = computed(() => {
    const task = this.currentTask();
    return task?.answers?.join(', ') ?? '';
  });

  /** Hints revealed based on timer expiry. */
  revealedHints = signal<Hint[]>([]);

  /** Whether any overlay is currently visible. */
  overlayVisible = computed(() => this.overlay() !== 'none');

  // ---- Effects ----

  /** Sync the timer and hints with the clock when the current task loads. */
  private readonly timerEffect = effect(() => {
    const task = this.currentTask();
    if (task) {
      untracked(() => {
        this.answerInput = '';
        this.wrongAnswer.set(false);
        this.syncWithClock();
      });
    }
  });

  constructor() {
    // Access route parameters
    this.route.params.subscribe((params) => {
      this.currentStep.set(params['step']);
    });
  }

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
    const isCorrect = task.answers.some((elem) => elem.trim().toLowerCase() === input);
    if (isCorrect) {
      this.handleCorrectAnswer();
    } else {
      this.handleWrongAnswer();
    }
  }

  private clearHintsAndAnswer(): void {
    this.answerRevealed.set(false);
    this.revealedHints.set([]);
  }

  /** Handle correct answer — show overlay, advance progress. */
  private handleCorrectAnswer(): void {
    this.overlay.set('correct');
    this.clearHintsAndAnswer();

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
    this.clearHintsAndAnswer();
  }

  onTimerFinished(finished: boolean): void {
    if (finished) {
      this.syncWithClock();
    }
  }

  /**
   * Work out the current timer phase, revealed hints and answer from
   * `progress.stepStartedAt`. Phases: task timer, then one per hint;
   * hint N is shown once phase N starts, the answer once all phases end.
   */
  private syncWithClock(): void {
    const task = this.currentTask();
    const user = this.auth.currentUser();
    if (!task || !user) return;

    const startedAt = Date.parse(this.progressRepository.ensureStepStartedAt(user.id));
    const durations = [task.timerMinutes, ...task.hints.map((hint) => hint.timerMinutes)];
    const now = Date.now();

    let phaseEnd = startedAt;
    let phase = 0;
    for (; phase < durations.length; phase++) {
      phaseEnd += durations[phase] * 60_000;
      if (now < phaseEnd) break;
    }

    const allElapsed = phase >= durations.length;
    this.timerSubstep.set(phase);
    this.revealedHints.set(task.hints.slice(0, Math.min(phase, task.hints.length)));
    this.answerRevealed.set(allElapsed);

    // Only push a new config when the end time changes; otherwise an expired
    // timer would emit isFinished -> sync -> restart -> emit... forever.
    if (this.timerConfig()?.endsAt !== phaseEnd) {
      this.timerConfig.set({ endsAt: phaseEnd });
    }
  }
}
