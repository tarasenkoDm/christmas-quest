import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GameTimerService } from '../../../core/services/game-timer.service';
import { ProgressRepositoryImpl } from '../../../core/repositories/progress.repository';
import { AuthService } from '../../../core/services/auth.service';

/**
 * QuestComplete — celebration page after finishing all tasks (SPEC §8).
 *
 * Displays a celebration message, the elapsed game time in MM:SS format
 * (calculated as finishTime - startTime via GameTimerService),
 * and a Play Again button that resets progress and redirects to the welcome page.
 */
@Component({
  selector: 'app-quest-complete',
  standalone: true,
  imports: [],
  styleUrl: './quest-complete.component.scss',
  templateUrl: './quest-complete.component.html',
})
export class QuestCompleteComponent implements OnInit {
  readonly gameTimer = inject(GameTimerService);
  readonly progressRepository = inject(ProgressRepositoryImpl);
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  flakes = Array.from({ length: 24 }, () => ({
    left: Math.random() * 100,
    duration: 6 + Math.random() * 8,
    delay: -Math.random() * 10,
    size: 10 + Math.random() * 14,
  }));

  ngOnInit(): void {
    const user = this.auth.currentUser();
    if (!user) return;

    // Restore the elapsed time from persisted progress (the in-memory timer is lost on reload),
    // then reset progress so the next visit to the welcome page offers Start.
    const progress = this.progressRepository.getByUserId(user.id);
    if (progress?.startedAt) {
      this.gameTimer.restore(progress.startedAt, progress.finishedAt);
    }
    this.progressRepository.reset(user.id);
  }

  /**
   * Reset game timer, then navigate to the welcome page.
   * Allows the user to play the quest again from the beginning.
   */
  playAgain(): void {
    this.gameTimer.reset();
    this.router.navigate(['/']);
  }
}
