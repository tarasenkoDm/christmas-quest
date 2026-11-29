import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

/**
 * AppHeader — top navigation bar.
 *
 * Shows username + Sign Out when logged in.
 * Admins additionally see Manage Tasks and Manage Users links.
 * Hidden when no user is logged in.
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './app-header.component.scss',
  templateUrl: './app-header.component.html',
})
export class AppHeaderComponent {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly isAdmin = computed(() => this.auth.isAdmin());

  logout(): void {
    this.auth.logout();

    this.router.navigate(['/']);
  }
}
