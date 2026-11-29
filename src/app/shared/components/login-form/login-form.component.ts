import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, required, submit } from '@angular/forms/signals';
import { AuthService } from '../../../core/services/auth.service';

/**
 * LoginForm — standalone login form with signal forms.
 *
 * Emits `loginSuccess` when credentials are accepted.
 * Displays error message with red border on failure (case-sensitive matching).
 */
@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [FormField, FormRoot],
  styleUrl: './login-form.component.scss',
  templateUrl: './login-form.component.html',
})
export class LoginFormComponent {
  readonly auth = inject(AuthService);

  @Output() loginSuccess = new EventEmitter<void>();

  loginModel = signal({ username: '', password: '' });

  loginForm = form(this.loginModel, (s) => {
    required(s.username);
    required(s.password);
  });

  showError = signal(false);

  submit() {
    if (this.loginForm().invalid()) {
      this.showError.set(true);
      return;
    }

    const value = this.loginModel();
    const success = this.auth.login(value.username, value.password);

    if (!success) {
      this.showError.set(true);
      return;
    }

    this.showError.set(false);
    this.loginSuccess.emit();
  };
}
