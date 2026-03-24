import { computed, Injectable, signal } from '@angular/core';

import { IntAuthState, IntUser } from '../models/auth.model';

const initialState: IntAuthState = {
  token: null,
  isAuthenticated: false,
  user: null,
};

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly state = signal<IntAuthState>(initialState);

  readonly token = computed(() => this.state().token);
  readonly isAuthenticated = computed(() => this.state().isAuthenticated);
  readonly user = computed(() => this.state().user);

  setAuthentication(authData: IntAuthState): void {
    this.state.set(authData);
  }

  setUser(user: IntUser): void {
    this.state.update((s) => ({ ...s, user }));
  }

  logout(): void {
    this.state.set(initialState);
  }
}
