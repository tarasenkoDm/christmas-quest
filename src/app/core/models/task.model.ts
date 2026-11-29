export interface Hint {
  text: string;
  timerMinutes: number;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  answers: string[];
  timerMinutes: number;
  hints: Hint[];
  assignedUserId: number | null;
  order: number;
}
