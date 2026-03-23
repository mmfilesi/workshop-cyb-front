import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { form, required, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-login',
  imports: [FormsModule, FormField],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginModel = signal({ user: '', password: '', remember: false });

  loginForm = form(this.loginModel, (schema) => {
    required(schema.user, { message: 'User is required' });
    required(schema.password, { message: 'Password is required' });
  });

  doLogin() {
    console.log({
      user: this.loginForm.user().value(),
      password: this.loginForm.password().value(),
      remember: this.loginForm.remember().value(),
    });
  }
}
