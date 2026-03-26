import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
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
  private http = inject(HttpClient);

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

    this.http.get('http://127.0.0.1:8000/holi').subscribe((data: any) => {
      console.log('datos recibidos desde back', data);
    });

    this.authStore.setAuthentication({
      token: 'dummy-token',
      isAuthenticated: true,
      user,
    });

    this.router.navigate(['/protected']);
  }
}
