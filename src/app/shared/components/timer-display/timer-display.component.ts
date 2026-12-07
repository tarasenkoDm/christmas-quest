import {
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { TimerConfig } from '../../../core/models/timer-config.model';

/**
 * TimerDisplay: standalone countdown timer component (SPEC §7.2).
 *
 * Displays MM:SS countdown.
 * Shows "Time's up" label when the timer expires.
 * No progress bar, no pause/stop controls.
 */
@Component({
  selector: 'app-timer-display',
  standalone: true,
  imports: [],
  styleUrl: './timer-display.component.scss',
  templateUrl: './timer-display.component.html',
})
export class TimerDisplayComponent {
  private readonly destroyRef = inject(DestroyRef);

  /** Timer configuration. Emit a new object to restart, even with the same minutes. */
  readonly timerValue = input.required<TimerConfig>();

  /** Emits true once when countdown reaches zero. */
  readonly isFinished = output<boolean>();

  /** Remaining time in seconds. */
  readonly remainingSeconds = signal(0);

  readonly isFinishedState = signal(false);

  /** Format seconds as MM:SS. */
  readonly formattedTime = computed(() => {
    const seconds = this.remainingSeconds();
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return `${this.pad(minutes)}:${this.pad(remaining)}`;
  });

  /** Display label for the timer stage. */
  readonly stageLabel = computed(() => (this.isFinishedState() ? "Time's up" : ''));

  private intervalId?: ReturnType<typeof setInterval>;

  constructor() {
    this.destroyRef.onDestroy(() => this.stopTimer());

    effect(() => {
      // The ONLY tracked dependency: a new object reference restarts the timer.
      const { minutes } = this.timerValue();

      // Everything below is untracked so writes/reads of other signals
      // (isFinishedState, remainingSeconds) never retrigger this effect.
      untracked(() => {
        this.isFinishedState.set(false);
        this.startTimer(minutes);
      });
    });
  }

  private startTimer(minutes: number): void {
    this.stopTimer();

    const duration = Math.max(0, Math.floor(minutes * 60));
    this.remainingSeconds.set(duration);

    if (duration === 0) {
      this.finishTimer();
      return;
    }

    this.intervalId = setInterval(() => {
      const remaining = this.remainingSeconds();

      if (remaining <= 1) {
        this.remainingSeconds.set(0);
        this.finishTimer();
        return;
      }

      this.remainingSeconds.update((value) => value - 1);
    }, 1000);
  }

  private finishTimer(): void {
    this.stopTimer();

    if (this.isFinishedState()) {
      return;
    }

    this.isFinishedState.set(true);
    this.isFinished.emit(true);
  }

  private stopTimer(): void {
    if (this.intervalId !== undefined) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
  }

  private pad(value: number): string {
    return value.toString().padStart(2, '0');
  }
}
