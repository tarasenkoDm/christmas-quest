import { Injectable, Signal, computed, signal } from '@angular/core';

/**
 * GameTimerService tracks the elapsed time of a quest game.
 *
 * Records `startTime` when the player presses the **Start** button
 * and `finishTime` when the quest is completed.
 * Elapsed time is calculated as `finishTime - startTime`.
 * Not displayed on screen during gameplay.
 * Shows `MM:SS` on the quest complete page.
 */
@Injectable({
  providedIn: 'root',
})
export class GameTimerService {
  // Start timestamp (Date.now() when start() is called)
  private readonly startTimeMs = signal(0);

  // Finish timestamp (Date.now() when stop() is called); 0 if not yet finished
  private readonly finishTimeMs = signal(0);

  // Whether the game timer has been stopped (quest completed)
  private readonly stopped = signal(false);

  // ---- Computed signals ----

  /** Elapsed time in milliseconds. Uses finishTime - startTime if stopped, otherwise Date.now() - startTime. */
  readonly elapsedMs: Signal<number> = computed(() => {
    const start = this.startTimeMs();
    if (start === 0) return 0;
    const finish = this.finishTimeMs();
    if (finish !== 0) {
      return finish - start;
    }
    return Date.now() - start;
  });

  /** Elapsed time in whole seconds (for display). */
  readonly elapsedSeconds: Signal<number> = computed(() => {
    return Math.floor(this.elapsedMs() / 1000);
  });

  /** Minutes part of the elapsed time (for MM:SS display). */
  readonly minutes: Signal<number> = computed(() => {
    const total = this.elapsedSeconds();
    return Math.floor(total / 60);
  });

  /** Seconds part of the elapsed time (for MM:SS display). */
  readonly seconds: Signal<number> = computed(() => {
    const total = this.elapsedSeconds();
    return total % 60;
  });

  /** Formatted elapsed time string in `MM:SS` format. */
  readonly formattedTime: Signal<string> = computed(() => {
    const mins = this.minutes();
    const secs = this.seconds();
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  });

  /** Whether the game timer has been started. */
  readonly isStarted: Signal<boolean> = computed(() => {
    return this.startTimeMs() !== 0;
  });

  /** Whether the game timer has been stopped (quest completed). */
  readonly isStopped: Signal<boolean> = computed(() => {
    return this.stopped();
  });

  // ---- Public API ----

  /**
   * Start the hidden game timer.
   * Called when the player presses the **Start** button on the welcome page.
   * Saves the current time as `startTime`.
   */
  start(): void {
    this.startTimeMs.set(Date.now());
    this.finishTimeMs.set(0);
    this.stopped.set(false);
  }

  /**
   * Stop the hidden game timer.
   * Called when the quest is completed. Saves the current time as `finishTime`.
   */
  stop(): void {
    this.finishTimeMs.set(Date.now());
    this.stopped.set(true);
  }

  /**
   * Restore the timer from persisted timestamps (e.g. `Progress.startedAt` / `finishedAt`).
   * Survives page reloads, unlike the in-memory state set by `start()` / `stop()`.
   */
  restore(startedAt: string, finishedAt: string | null): void {
    const finish = finishedAt ? Date.parse(finishedAt) : 0;
    this.startTimeMs.set(Date.parse(startedAt));
    this.finishTimeMs.set(finish);
    this.stopped.set(finish !== 0);
  }

  /**
   * Reset the timer to its initial state.
   * Called when the player clicks "Play Again".
   */
  reset(): void {
    this.startTimeMs.set(0);
    this.finishTimeMs.set(0);
    this.stopped.set(false);
  }

  /**
   * Returns the formatted elapsed time as `MM:SS`.
   * Useful for one-off reads without subscribing to the signal.
   */
  getFormattedTime(): string {
    return this.formattedTime();
  }
}
