import { Component, computed, inject } from '@angular/core';
import {
  RouterOutlet,
  Router,
  RouterLink,
  RouterLinkActive,
  NavigationEnd,
} from '@angular/router';
import { filter } from 'rxjs/operators';

/**
 * AdminShell — shared layout for all admin pages (SPEC §9, §10).
 *
 * Provides a consistent header with navigation between Tasks and Users
 * management sections, plus a link back to the quest. Active nav links
 * are highlighted based on the current route.
 */
@Component({
  selector: 'app-admin-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="container-fluid py-4">
      <!-- Admin Header -->
      <div class="d-flex align-items-center justify-content-between mb-4 border-bottom pb-3">
        <div class="d-flex align-items-center gap-3">
          <a
            class="btn btn-outline-secondary btn-sm"
            routerLink="/"
            routerLinkActive="router-link-active"
            [routerLinkActiveOptions]="{ exact: false }"
          >
            ← Back to Quest
          </a>
          <h2 class="mb-0 fw-bold">🎄 Admin Panel</h2>
        </div>
      </div>

      <!-- Navigation Tabs -->
      <ul class="nav nav-pills mb-4">
        <li class="nav-item">
          <a
            class="nav-link"
            routerLink="/admin/tasks"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: true }"
          >
            📋 Manage Tasks
          </a>
        </li>
        <li class="nav-item">
          <a
            class="nav-link"
            routerLink="/admin/users"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: true }"
          >
            👥 Manage Users
          </a>
        </li>
      </ul>

      <!-- Child admin page content -->
      <router-outlet></router-outlet>
    </div>
  `,
})
export class AdminShellComponent {
  private readonly router = inject(Router);

  /**
   * Returns the current route path for active link highlighting.
   */
  readonly currentUrl = computed(() => this.router.url);

  constructor() {
    // Ensure active link state updates on navigation
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      // RouterLinkActive handles this automatically, but we keep this hook
      // in case future logic needs to react to admin route changes.
    });
  }
}
