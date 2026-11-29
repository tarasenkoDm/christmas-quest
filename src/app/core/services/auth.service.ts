import { computed, Injectable, signal } from '@angular/core';
import { User } from '../models/user.model';
import { UserRepositoryImpl } from '../repositories/user.repository';

const SESSION_KEY = 'quest_session';

/**
 * AuthService manages authentication state and session persistence.
 *
 * Provides login/logout, session re-validation on init, current user signal,
 * and role-based access checks. Session is stored in localStorage.
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  /** The currently logged-in user; undefined when no session exists. */
  readonly currentUser = signal<User | undefined>(this.loadSession());

  /** Whether a user is currently logged in. */
  readonly isAuthenticated = computed(() => this.currentUser() !== undefined);

  /** Whether the current user has the admin role. */
  readonly isAdmin = computed(() => this.currentUser()?.role === 'admin');

  constructor(private userRepository: UserRepositoryImpl) {
    // Re-validate session on init: user may have been deleted or role changed
    this.revalidateSession();
  }

  /** Load the stored session from localStorage and resolve the user. */
  private loadSession(): User | undefined {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return undefined;
      const userId = Number(JSON.parse(raw));
      if (Number.isNaN(userId)) return undefined;
      return this.userRepository.getById(userId);
    } catch {
      return undefined;
    }
  }

  /** Re-validate the stored session against the user store. */
  private revalidateSession(): void {
    const user = this.loadSession();
    this.currentUser.set(user);
  }

  /**
   * Log in with username and password (case-sensitive matching).
   * Returns true on success, false on failure.
   */
  login(username: string, password: string): boolean {
    console.log(username);
    console.log(password);
    const user = this.userRepository
      .getAll()
      .find((u) => u.username === username && u.password === password);

    console.log(user);
    if (!user) {
      return false;
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify(user.id));
    this.currentUser.set(user);
    return true;
  }

  /** Log out the current user. Clears session and resets state. */
  logout(): void {
    localStorage.removeItem(SESSION_KEY);
    this.currentUser.set(undefined);
  }
}
