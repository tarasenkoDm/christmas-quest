import { Injectable, Signal, computed, signal } from '@angular/core';
import { Task } from '../models/task.model';

/**
 * TimerService manages a simple countdown for quest tasks.
 *
 * Takes a number of seconds as input, displays `MM:SS`, and decrements once per second.
 * No pause/stop controls. No progress bar.
 * Wall-clock accurate via deadline-based approach — stays correct in background tabs.
 */
@Injectable({
  providedIn: 'root',
})
export class TimerService {
  // Force re-evaluation on each tick
  private readonly tickSignal = signal(0);

  // Current task configuration
  private readonly taskSignal = signal<Task | null>(null);

  // Absolute deadline timestamp (Date.now() + duration)
  private readonly deadlineMs = signal(0);

  // Whether the timer is actively running
  private readonly running = signal(false);

  // Total duration of the current stage in seconds (for progress calculation)
  private readonly totalSeconds = signal(0);

  // ---- Computed signals ----

  /** Remaining time in milliseconds. Clamped to 0 when expired. */
  readonly remainingMs: Signal<number> = computed(() => {
    this.tickSignal(); // Force re-evaluation on each tick
    if (!this.running()) return 0;
    const remaining = this.deadlineMs() - Date.now();
    return Math.max(0, remaining);
  });

  /** Remaining time in whole seconds (for display). */
  readonly remainingSeconds: Signal<number> = computed(() => {
    return Math.ceil(this.remainingMs() / 1000);
  });

  /** Minutes part of the countdown (for MM:SS display). */
  readonly minutes: Signal<number> = computed(() => {
    const total = this.remainingSeconds();
    return Math.floor(total / 60);
  });

  /** Seconds part of the countdown (for MM:SS display). */
  readonly seconds: Signal<number> = computed(() => {
    const total = this.remainingSeconds();
    return total % 60;
  });

  /** Formatted countdown string in `MM:SS` format. */
  readonly formattedTime: Signal<string> = computed(() => {
    const mins = this.minutes();
    const secs = this.seconds();
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  });

  /** Whether the timer has expired (reached 00:00). */
  readonly isExpired: Signal<boolean> = computed(() => {
    return this.running() && this.remainingMs() <= 0;
  });

  /** Whether the timer is currently running. */
  readonly isRunning: Signal<boolean> = computed(() => {
    return this.running();
  });

  /** Progress percentage from 0 (start) to 100 (expired). */
  readonly progressPercent: Signal<number> = computed(() => {
    const total = this.totalSeconds();
    if (total <= 0) return 100;
    const remaining = this.remainingSeconds();
    const elapsed = total - remaining;
    return Math.max(0, Math.min(100, (elapsed / total) * 100));
  });

  /** Display label for the timer stage. */
  readonly stageLabel: Signal<string> = computed(() => {
    if (this.isExpired()) return "Time's up";
    if (!this.running()) return '';
    return '';
  });

  /** The current task. */
  readonly currentTask: Signal<Task | null> = computed(() => this.taskSignal());

  // ---- Public API ----

  /**
   * Start the timer for a task.
   * Converts timerMinutes to seconds and sets an absolute deadline.
   */
  start(task: Task): void {
    this.taskSignal.set(task);
    const totalMs = task.timerMinutes * 60 * 1000;
    this.totalSeconds.set(Math.ceil(totalMs / 1000));
    this.deadlineMs.set(Date.now() + totalMs);
    this.running.set(true);
    this.startTickLoop();
  }

  /**
   * Start the timer with a specific number of seconds.
   * Useful for hint timers or standalone usage.
   */
  startWithSeconds(seconds: number): void {
    this.totalSeconds.set(seconds);
    this.deadlineMs.set(Date.now() + seconds * 1000);
    this.running.set(true);
    this.startTickLoop();
  }

  /** Reset the timer to its initial state. */
  reset(): void {
    this.running.set(false);
    this.deadlineMs.set(0);
    this.totalSeconds.set(0);
    this.taskSignal.set(null);
    stop(this.tickLoopRef);
  }

  // ---- Tick loop ----

  private tickLoopRef: ReturnType<typeof runTickLoop> | null = null;

  private startTickLoop(): void {
    stop(this.tickLoopRef);
    this.tickLoopRef = runTickLoop(() => {
      this.tickSignal.update((n) => n + 1);
      // Stop ticking when expired
      if (this.isExpired()) {
        stop(this.tickLoopRef);
      }
    });
  }
}

/**
 * Runs a function on each animation frame.
 * Returns a stop function for cleanup.
 */
function runTickLoop(fn: () => void): () => void {
  let running = true;
  let rafId: number | null = null;

  function tick(): void {
    if (!running) return;
    fn();
    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);

  return () => {
    running = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
    }
  };
}

function stop(ref: ReturnType<typeof runTickLoop> | null): void {
  if (ref) ref();
}
