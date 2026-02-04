import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type UserRole = 'Admin' | 'User';

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  tenantId: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<AuthUser | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  // Mock user database
  private mockUsers: AuthUser[] = [
    {
      id: '1',
      username: 'admin',
      email: 'admin@tenant1.com',
      role: 'Admin',
      tenantId: 'tenant1'
    },
    {
      id: '2',
      username: 'user',
      email: 'user@tenant1.com',
      role: 'User',
      tenantId: 'tenant1'
    },
    {
      id: '3',
      username: 'admin2',
      email: 'admin@tenant2.com',
      role: 'Admin',
      tenantId: 'tenant2'
    },
    {
      id: '4',
      username: 'user2',
      email: 'user@tenant2.com',
      role: 'User',
      tenantId: 'tenant2'
    }
  ];

  constructor() {
    this.checkAuthStatus();
  }

  /**
   * Check if user is already logged in (from localStorage)
   */
  private checkAuthStatus(): void {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        this.currentUserSubject.next(user);
        this.isAuthenticatedSubject.next(true);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        this.logout();
      }
    }
  }

  /**
   * Login with credentials
   */
  login(credentials: LoginCredentials): Observable<AuthUser> {
    return new Observable(observer => {
      // Simulate API call delay
      setTimeout(() => {
        const user = this.mockUsers.find(
          u => u.username === credentials.username && 
          credentials.password === 'password' // Simple password for demo
        );

        if (user) {
          // Save user to localStorage
          localStorage.setItem('currentUser', JSON.stringify(user));
          this.currentUserSubject.next(user);
          this.isAuthenticatedSubject.next(true);
          observer.next(user);
          observer.complete();
        } else {
          observer.error(new Error('Invalid credentials'));
        }
      }, 500);
    });
  }

  /**
   * Logout user
   */
  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  /**
   * Get current user
   */
  getCurrentUser(): AuthUser | null {
    return this.currentUserSubject.value;
  }

  /**
   * Check if user has Admin role
   */
  isAdmin(): boolean {
    return this.currentUserSubject.value?.role === 'Admin';
  }

  /**
   * Check if user has specific role
   */
  hasRole(role: UserRole): boolean {
    return this.currentUserSubject.value?.role === role;
  }

  /**
   * Get available mock credentials for testing
   */
  getMockCredentials() {
    return [
      { username: 'admin', password: 'password', role: 'Admin', tenant: 'Tenant 1' },
      { username: 'user', password: 'password', role: 'User', tenant: 'Tenant 1' },
      { username: 'admin2', password: 'password', role: 'Admin', tenant: 'Tenant 2' },
      { username: 'user2', password: 'password', role: 'User', tenant: 'Tenant 2' }
    ];
  }
}
