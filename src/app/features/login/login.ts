import { Component, inject, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, required, FormField } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { AuthStore } from '../../core/store/auth.store';
import { IntUser } from '../../core/models/auth.model';

@Component({
  selector: 'app-login',
  imports: [FormsModule, FormField],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private authStore = inject(AuthStore);
  private router = inject(Router);

  loginModel = signal({ user: '', password: '', remember: false });

  loginForm = form(this.loginModel, (schema) => {
    required(schema.user, { message: 'User is required' });
    required(schema.password, { message: 'Password is required' });
  });

  doLogin() {
    /* Si el formulario no es correcto, paramos el proceso */
    if (this.loginForm.user().invalid() || this.loginForm.password().invalid()) {
      return;
    }

    const user: IntUser = {
      email: this.loginForm.user().value(),
      username: this.loginForm.user().value(),
    };

    /* Aquí haremos más adelante una llamada a back */

    this.authStore.setAuthentication({
      token: 'dummy-token',
      isAuthenticated: true,
      user,
    });

    this.router.navigate(['/protected']);
  }
}
