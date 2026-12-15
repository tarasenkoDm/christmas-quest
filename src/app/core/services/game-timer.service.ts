import { Injectable, computed, signal } from '@angular/core';

/**
 * GameTimerService holds the total time a player spent on the quest.
 *
 * The time is derived from the persisted `Progress.startedAt` / `finishedAt`
 * timestamps (see `restore()`), so it survives page reloads.
 * Not displayed during gameplay; shown as `MM:SS` on the quest complete page.
 */
@Injectable({
  providedIn: 'root',
})
export class GameTimerService {
  private readonly elapsedMs = signal(0);

  /** Elapsed time formatted as `MM:SS`. */
  readonly formattedTime = computed(() => {
    const totalSeconds = Math.floor(this.elapsedMs() / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  });

  /**
   * Set the elapsed time from persisted timestamps.
   * If the quest isn't finished yet, the time is measured up to now.
   */
  restore(startedAt: string, finishedAt: string | null): void {
    const start = Date.parse(startedAt);
    const finish = finishedAt ? Date.parse(finishedAt) : Date.now();
    this.elapsedMs.set(Math.max(0, finish - start) || 0);
  }

  /** Clear the timer. Called when the player clicks "Play Again". */
  reset(): void {
    this.elapsedMs.set(0);
  }
}
