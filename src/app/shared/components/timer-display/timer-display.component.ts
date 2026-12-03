import { Component, computed, effect, inject, input, output, Signal, signal } from '@angular/core';
import { TimerService } from '../../../core/services/timer.service';

/**
 * TimerDisplay — standalone countdown timer component (SPEC §7.2).
 *
 * Displays MM:SS countdown bound to TimerService.
 * Shows "Time's up" label when timer expires.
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
  readonly timerService = inject(TimerService);

  /** Initial timer duration in minutes. */
  readonly timerValue = input.required<number>();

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

  private intervalId?: ReturnType<typeof setInterval>;

  constructor() {
    effect(() => {
      const minutes = this.timerValue();

      this.startTimer(minutes);
    });
  }

  private startTimer(minutes: number): void {
    this.stopTimer();

    const duration = Math.max(0, Math.floor(minutes * 60));

    this.remainingSeconds.set(duration);
    this.isFinishedState.set(false);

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

  ngOnDestroy(): void {
    this.stopTimer();
  }

  /** Display label for the timer stage. */
  readonly stageLabel: Signal<string> = computed(() => {
    return this.isFinishedState() ? "Time's up" : '';
  });
}
