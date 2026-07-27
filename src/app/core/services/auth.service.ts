import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { BehaviorSubject, Observable } from 'rxjs';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private storage = inject(StorageService);
  private api = inject(ApiService);

  private userTokenKey = 'token';

  authState = new BehaviorSubject<boolean>(this.hasToken());
  authState$ = this.authState.asObservable();

  // =====================
  // SIGN UP
  // =====================
  signup(data: any) {
    return this.api.post('/auth/signup', data);
  }

  // =====================
  // SIGN IN
  // =====================
  login(data: any) {
    return this.api.post('/gafi-cpcr/authentication/login', data);
  }

  // =====================
  // SAVE TOKEN
  // =====================
  saveToken(token: string) {
    this.storage.set(this.userTokenKey, token);
    this.authState.next(true);
  }

  // =====================
  // GET TOKEN
  // =====================
  getToken(): string | null {
    return this.storage.get(this.userTokenKey);
  }

  // =====================
  // LOGOUT
  // =====================
  logout() {
    this.storage.remove(this.userTokenKey);
    this.authState.next(false);
  }

  // =====================
  // CHECK AUTH
  // =====================
  private hasToken(): boolean {
    return !!this.storage.get(this.userTokenKey);
  }

  isAuthenticated(): boolean {
    return this.hasToken();
  }

  // =====================
  // FORGOT PASSWORD
  // =====================
  forgotPassword(email: string) {
    return this.api.post('/auth/forgotPasswords', { email });
  }

  // =====================
  // VERIFY CODE
  // =====================
  verifyResetCode(code: string) {
    return this.api.post('/auth/verifyResetCode', { resetCode: code });
  }

  // =====================
  // RESET PASSWORD
  // =====================
  resetPassword(data: any) {
    return this.api.put('/auth/resetPassword', data);
  }
}
