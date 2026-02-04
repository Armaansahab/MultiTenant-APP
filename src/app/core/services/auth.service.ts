import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  userId: string;
  tenantId: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  private tokenSubject = new BehaviorSubject<string | null>(null);
  public token$ = this.tokenSubject.asObservable();

  constructor() {
    this.checkAuthStatus();
  }

  private checkAuthStatus(): void {
    const token = localStorage.getItem('authToken');
    if (token) {
      this.tokenSubject.next(token);
      this.isAuthenticatedSubject.next(true);
    }
  }

  login(credentials: AuthCredentials): Observable<AuthResponse> {
    return new Observable(observer => {
      setTimeout(() => {
        // Mock authentication
        if (credentials.email && credentials.password) {
          const mockResponse: AuthResponse = {
            token: 'mock-jwt-token-' + Date.now(),
            userId: '1',
            tenantId: '1'
          };
          localStorage.setItem('authToken', mockResponse.token);
          this.tokenSubject.next(mockResponse.token);
          this.isAuthenticatedSubject.next(true);
          observer.next(mockResponse);
          observer.complete();
        } else {
          observer.error('Invalid credentials');
        }
      }, 500);
    });
  }

  logout(): void {
    localStorage.removeItem('authToken');
    this.tokenSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  getToken(): string | null {
    return this.tokenSubject.value;
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  refreshToken(): Observable<AuthResponse> {
    return new Observable(observer => {
      setTimeout(() => {
        const newToken = 'mock-jwt-token-' + Date.now();
        localStorage.setItem('authToken', newToken);
        this.tokenSubject.next(newToken);
        observer.next({
          token: newToken,
          userId: '1',
          tenantId: '1'
        });
        observer.complete();
      }, 300);
    });
  }
}
