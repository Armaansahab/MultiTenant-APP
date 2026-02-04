import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Tenant {
  id: string;
  name: string;
  domain: string;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: Date;
  planType: 'basic' | 'professional' | 'enterprise';
}

@Injectable({
  providedIn: 'root'
})
export class TenantService {
  private currentTenantSubject = new BehaviorSubject<Tenant | null>(null);
  public currentTenant$ = this.currentTenantSubject.asObservable();

  private tenantsSubject = new BehaviorSubject<Tenant[]>([]);
  public tenants$ = this.tenantsSubject.asObservable();

  constructor() {
    this.loadMockTenants();
  }

  private loadMockTenants(): void {
    const mockTenants: Tenant[] = [
      {
        id: '1',
        name: 'Acme Corporation',
        domain: 'acme.example.com',
        status: 'active',
        createdAt: new Date('2024-01-15'),
        planType: 'enterprise'
      },
      {
        id: '2',
        name: 'Tech Startup Inc',
        domain: 'techstartup.example.com',
        status: 'active',
        createdAt: new Date('2024-02-20'),
        planType: 'professional'
      },
      {
        id: '3',
        name: 'Digital Solutions Ltd',
        domain: 'digsol.example.com',
        status: 'inactive',
        createdAt: new Date('2024-03-10'),
        planType: 'basic'
      }
    ];
    this.tenantsSubject.next(mockTenants);
    if (mockTenants.length > 0) {
      this.currentTenantSubject.next(mockTenants[0]);
    }
  }

  getTenants(): Observable<Tenant[]> {
    return this.tenants$;
  }

  getCurrentTenant(): Observable<Tenant | null> {
    return this.currentTenant$;
  }

  setCurrentTenant(tenant: Tenant): void {
    this.currentTenantSubject.next(tenant);
  }

  createTenant(tenant: Omit<Tenant, 'id' | 'createdAt'>): void {
    const newTenant: Tenant = {
      ...tenant,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    const currentTenants = this.tenantsSubject.value;
    this.tenantsSubject.next([...currentTenants, newTenant]);
  }

  updateTenant(id: string, updates: Partial<Tenant>): void {
    const currentTenants = this.tenantsSubject.value;
    const updatedTenants = currentTenants.map(t =>
      t.id === id ? { ...t, ...updates } : t
    );
    this.tenantsSubject.next(updatedTenants);
  }

  deleteTenant(id: string): void {
    const currentTenants = this.tenantsSubject.value;
    this.tenantsSubject.next(currentTenants.filter(t => t.id !== id));
  }
}
