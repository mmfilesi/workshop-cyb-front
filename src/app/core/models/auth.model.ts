export interface IntLoginData {
  userName: string;
  password: string;
  remember: boolean;
}

export interface IntUser {
  username: string;
  email: string;
}

export interface IntAuthState {
  token: string | null;
  isAuthenticated: boolean;
  user?: IntUser | null;
}
