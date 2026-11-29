import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormField, FormRoot, form, minLength, required, validate } from '@angular/forms/signals';
import { UserRole } from '../../../../core/models/user.model';
import { UserRepositoryImpl } from '../../../../core/repositories/user.repository';
import { AuthService } from '../../../../core/services/auth.service';

interface UserFormModel {
  username: string;
  password: string;
  role: UserRole;
}

/** Admin user form for creating and editing users (SPEC §10.2–10.3). */
@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [FormField, FormRoot, RouterLink],
  styleUrl: './user-form.component.scss',
  templateUrl: './user-form.component.html',
})
export class UserFormComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly userRepository = inject(UserRepositoryImpl);
  private readonly auth = inject(AuthService);

  readonly isEdit = computed(() => this.route.snapshot.paramMap.has('id'));
  private readonly userId = computed(() => {
    const id = this.route.snapshot.paramMap.get('id');
    return id === null || !Number.isInteger(Number(id)) ? null : Number(id);
  });
  readonly existingUser = computed(() => {
    const id = this.userId();
    return id === null ? null : (this.userRepository.getById(id) ?? null);
  });

  readonly userModel = signal<UserFormModel>({ username: '', password: '', role: 'user' });
  readonly userForm = form(this.userModel, (path) => {
    required(path.username);
    minLength(path.username, 3);
    validate(path.username, ({ value }) => {
      const username = value();
      return this.userRepository.isUsernameTaken(username, this.userId() ?? undefined)
        ? { kind: 'usernameTaken', message: 'Username is already taken.' }
        : null;
    });

    required(path.password);
    minLength(path.password, 4);
    required(path.role);
    validate(path.role, ({ value }) => {
      const user = this.existingUser();
      if (!user || value() !== 'user' || user.role !== 'admin') return null;
      if (user.id === this.auth.currentUser()?.id) {
        return { kind: 'selfDemotion', message: 'You cannot demote yourself.' };
      }
      if (this.userRepository.getAll().filter((candidate) => candidate.role === 'admin').length <= 1) {
        return { kind: 'lastAdmin', message: 'The last administrator cannot be demoted.' };
      }
      return null;
    });
  });

  readonly saveError = signal('');

  constructor() {
    const user = this.existingUser();
    if (user) {
      this.userModel.set({ username: user.username, password: user.password, role: user.role });
    }
  }

  onSubmit(): void {
    if (this.userForm().invalid()) return;

    const value = this.userModel();
    try {
      const user = this.isEdit()
        ? this.userRepository.update(this.userId()!, value)
        : this.userRepository.create(value);

      if (this.auth.currentUser()?.id === user.id) {
        this.auth.currentUser.set(user);
      }

      this.router.navigate(['/admin/users']);
    } catch (error) {
      this.saveError.set(error instanceof Error ? error.message : 'Unable to save this user.');
    }
  }
}
