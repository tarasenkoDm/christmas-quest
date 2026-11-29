import { Component, inject } from '@angular/core';
import { TimerService } from '../../../core/services/timer.service';

/**
 * TimerDisplay — standalone countdown timer component (SPEC §7.2).
 *
 * Displays MM:SS countdown bound to TimerService.
 * Shows "Time's up" label when timer expires.
 * No progress bar, no pause/stop controls.
 */
@Component({
  selector: 'app-timer-display',
  standalone: true,
  imports: [],
  styleUrl: './timer-display.component.scss',
  templateUrl: './timer-display.component.html',
})
export class TimerDisplayComponent {
  readonly timerService = inject(TimerService);
}
