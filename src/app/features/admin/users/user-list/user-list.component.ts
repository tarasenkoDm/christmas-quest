import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { User } from '../../../../core/models/user.model';
import { UserRepositoryImpl } from '../../../../core/repositories/user.repository';

/** Admin user list with user actions (SPEC §10.1). */
@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './user-list.component.scss',
  templateUrl: './user-list.component.html',
})
export class UserListComponent {
  private readonly userRepository = inject(UserRepositoryImpl);
  private readonly auth = inject(AuthService);

  readonly users = computed(() => this.userRepository.getAll());
  readonly currentUser = this.auth.currentUser;
  readonly userToDelete = signal<User | null>(null);
  readonly deleteError = signal('');

  confirmDelete(user: User): void {
    if (user.id === this.currentUser()?.id) return;
    this.deleteError.set('');
    this.userToDelete.set(user);
  }

  cancelDelete(): void {
    this.userToDelete.set(null);
    this.deleteError.set('');
  }

  deleteUser(): void {
    const user = this.userToDelete();
    if (!user || user.id === this.currentUser()?.id) return;

    try {
      this.userRepository.delete(user.id);
      this.cancelDelete();
    } catch (error) {
      this.deleteError.set(error instanceof Error ? error.message : 'Unable to delete this user.');
    }
  }

  onModalBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.cancelDelete();
  }
}
