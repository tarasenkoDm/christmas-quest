import { Component, input } from '@angular/core';

/**
 * AnswerOverlay — standalone full-screen answer feedback overlay (SPEC §7).
 *
 * Displays a full-screen overlay when the player submits an answer.
 * - Correct: green background with spinning 🎄 and "Correct! 🎉" message.
 * - Wrong: red background with shaking 😢 and "Not quite…" message.
 *
 * The overlay auto-dismisses after a short delay.
 * TaskPage controls visibility via *ngIf (or @if) and passes the type.
 */
@Component({
  selector: 'app-answer-overlay',
  standalone: true,
  imports: [],
  styleUrl: './answer-overlay.component.scss',
  templateUrl: './answer-overlay.component.html',
})
export class AnswerOverlayComponent {
  /** The overlay type: 'correct' for green success, 'wrong' for red error. */
  readonly type = input.required<'correct' | 'wrong' | 'none'>();
}
