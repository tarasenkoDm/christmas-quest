import { Injectable, signal } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Progress } from '../models/progress.model';
import { ProgressRepository } from './progress.repository.interface';
import { toObservable } from '@angular/core/rxjs-interop';

const STORAGE_KEY = 'quest_progress';

/**
 * localStorage-backed ProgressRepository implementation.
 *
 * Provides per-user progress tracking with start/advance/complete/reset lifecycle
 * methods, elapsed time calculation, and signal-based reactive output.
 */
@Injectable({
  providedIn: 'root',
})
export class ProgressRepositoryImpl implements ProgressRepository {
  private progressSignal = signal<Progress[]>(this.load());

  progress$(userId: number): Observable<Progress | undefined> {
    return toObservable(this.progressSignal.asReadonly())
      .pipe(map((all) => all.find((p) => p.userId === userId)));
  }

  private load(): Progress[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private save(progressRecords: Progress[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progressRecords));
    this.progressSignal.set(progressRecords);
  }

  getByUserId(userId: number): Progress | undefined {
    return this.progressSignal().find((p) => p.userId === userId);
  }

  upsert(progress: Progress): void {
    const records = this.progressSignal();
    const index = records.findIndex((p) => p.userId === progress.userId);

    if (index === -1) {
      this.save([...records, progress]);
    } else {
      const updated = [...records];
      updated[index] = progress;
      this.save(updated);
    }
  }

  /** Start a quest for a user. Sets currentStep to 1 and startedAt to now. */
  start(userId: number): Progress {
    const now = new Date().toISOString();
    const progress: Progress = {
      userId,
      currentStep: 1,
      startedAt: now,
      finishedAt: null,
      stepStartedAt: now,
    };
    this.upsert(progress);
    return progress;
  }

  /** Advance to the next step. Returns the updated progress. */
  advanceStep(userId: number): Progress | undefined {
    const progress = this.getByUserId(userId);
    if (!progress) {
      return undefined;
    }

    const updated = {
      ...progress,
      currentStep: progress.currentStep + 1,
      stepStartedAt: new Date().toISOString(),
    };
    this.upsert(updated);
    return updated;
  }

  /**
   * Return when the current step started. Records saved before `stepStartedAt`
   * existed get it set to now (and saved), so the schedule starts from here.
   */
  ensureStepStartedAt(userId: number): string {
    const progress = this.getByUserId(userId);
    if (progress?.stepStartedAt) {
      return progress.stepStartedAt;
    }
    const now = new Date().toISOString();
    if (progress) {
      this.upsert({ ...progress, stepStartedAt: now });
    }
    return now;
  }

  /** Complete the quest. Sets finishedAt to now if not already set. Returns the updated progress. */
  complete(userId: number): Progress | undefined {
    const progress = this.getByUserId(userId);
    if (!progress) {
      return undefined;
    }

    // Only set finishedAt on first completion
    const updated = { ...progress, finishedAt: progress.finishedAt ?? new Date().toISOString() };
    this.upsert(updated);
    return updated;
  }

  /** Reset progress for a user (Play Again). Removes only that user's record. */
  reset(userId: number): void {
    this.deleteByUserId(userId);
  }

  deleteByUserId(userId: number): void {
    const records = this.progressSignal();
    const updated = records.filter((progress) => progress.userId !== userId);
    if (updated.length !== records.length) this.save(updated);
  }

  /** Calculate elapsed time in milliseconds between startedAt and finishedAt. Returns 0 if either is null. */
  getElapsedTimeMs(progress: Progress): number {
    if (!progress.startedAt || !progress.finishedAt) {
      return 0;
    }
    return new Date(progress.finishedAt).getTime() - new Date(progress.startedAt).getTime();
  }

  /** Format elapsed time for display (e.g., "12 minutes", "45 seconds"). */
  formatElapsedTime(progress: Progress): string {
    const elapsedMs = this.getElapsedTimeMs(progress);
    const totalSeconds = Math.floor(elapsedMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    if (minutes >= 1) {
      return `You spent ${minutes} minute${minutes === 1 ? '' : 's'}`;
    }
    return `You spent ${seconds} second${seconds === 1 ? '' : 's'}`;
  }
}
