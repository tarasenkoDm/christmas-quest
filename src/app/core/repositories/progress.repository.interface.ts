import { Observable } from 'rxjs';
import { Progress } from '../models/progress.model';

export interface ProgressRepository {
  /** Emits the current progress for a specific user whenever it changes. */
  progress$(userId: number): Observable<Progress | undefined>;

  /** Get progress for a user. Returns undefined if not found. */
  getByUserId(userId: number): Progress | undefined;

  /** Create or update progress for a user. */
  upsert(progress: Progress): void;

  /** Start a quest for a user. Sets currentStep to 1 and startedAt to now. */
  start(userId: number): Progress;

  /** Advance to the next step. Returns the updated progress. */
  advanceStep(userId: number): Progress | undefined;

  /** Complete the quest. Sets finishedAt to now if not already set. Returns the updated progress. */
  complete(userId: number): Progress | undefined;

  /** Reset progress for a user (Play Again). Clears currentStep, startedAt, finishedAt. */
  reset(userId: number): void;

  /** Remove all progress for a deleted user. */
  deleteByUserId(userId: number): void;

  /** Calculate elapsed time in milliseconds between startedAt and finishedAt. Returns 0 if either is null. */
  getElapsedTimeMs(progress: Progress): number;

  /** Format elapsed time for display (e.g., "12 minutes", "45 seconds"). */
  formatElapsedTime(progress: Progress): string;
}
