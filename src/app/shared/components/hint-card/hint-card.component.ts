import { Component, input } from '@angular/core';

/**
 * HintCard — standalone hint display component (SPEC §7).
 *
 * Renders a single hint as a Bootstrap alert card with fade-in animation.
 * Stacked under the task description, revealed when timer expires.
 */
@Component({
  selector: 'app-hint-card',
  standalone: true,
  imports: [],
  styleUrl: './hint-card.component.scss',
  templateUrl: './hint-card.component.html',
})
export class HintCardComponent {
  /** The hint text to display. */
  readonly hintText = input.required<string>();

  /** The 1-based index of this hint (e.g., 1, 2, 3). */
  readonly hintIndex = input.required<number>();

  /** The total number of hints for this task. */
  readonly totalHints = input.required<number>();
}
