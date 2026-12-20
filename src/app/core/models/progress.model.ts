export interface Progress {
  userId: number;
  currentStep: number;
  startedAt: string | null;
  finishedAt: string | null;
  /** When the current step began; the timer and hint schedule are worked out from this. */
  stepStartedAt: string | null;
}
