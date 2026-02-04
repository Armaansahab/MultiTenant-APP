import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'user' | 'manager';
  tenantId: string;
  isActive: boolean;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private usersSubject = new BehaviorSubject<User[]>([]);
  public users$ = this.usersSubject.asObservable();

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    this.loadMockUsers();
  }

  private loadMockUsers(): void {
    const mockUsers: User[] = [
      {
        id: '1',
        email: 'admin@acme.com',
        firstName: 'John',
        lastName: 'Admin',
        role: 'admin',
        tenantId: '1',
        isActive: true,
        createdAt: new Date('2024-01-16')
      },
      {
        id: '2',
        email: 'manager@acme.com',
        firstName: 'Sarah',
        lastName: 'Manager',
        role: 'manager',
        tenantId: '1',
        isActive: true,
        createdAt: new Date('2024-01-20')
      },
      {
        id: '3',
        email: 'user@acme.com',
        firstName: 'Mike',
        lastName: 'Developer',
        role: 'user',
        tenantId: '1',
        isActive: true,
        createdAt: new Date('2024-02-01')
      }
    ];
    this.usersSubject.next(mockUsers);
    this.currentUserSubject.next(mockUsers[0]);
  }

  getUsers(): Observable<User[]> {
    return this.users$;
  }

  getUsersByTenant(tenantId: string): Observable<User[]> {
    return new Observable(observer => {
      const users = this.usersSubject.value.filter(u => u.tenantId === tenantId);
      observer.next(users);
      observer.complete();
    });
  }

  getCurrentUser(): Observable<User | null> {
    return this.currentUser$;
  }

  createUser(user: Omit<User, 'id' | 'createdAt'>): void {
    const newUser: User = {
      ...user,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    const currentUsers = this.usersSubject.value;
    this.usersSubject.next([...currentUsers, newUser]);
  }

  updateUser(id: string, updates: Partial<User>): void {
    const currentUsers = this.usersSubject.value;
    const updatedUsers = currentUsers.map(u =>
      u.id === id ? { ...u, ...updates } : u
    );
    this.usersSubject.next(updatedUsers);
  }

  deleteUser(id: string): void {
    const currentUsers = this.usersSubject.value;
    this.usersSubject.next(currentUsers.filter(u => u.id !== id));
  }
}
