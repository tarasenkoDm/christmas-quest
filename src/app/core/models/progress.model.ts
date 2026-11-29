export interface Progress {
  userId: number;
  currentStep: number;
  startedAt: string | null;
  finishedAt: string | null;
}
