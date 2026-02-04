import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

export interface TenantTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  textColor: string;
}

export interface TenantConfig {
  id: string;
  name: string;
  subdomain: string;
  logo: string;
  logoText: string;
  layout: 'sidenav' | 'topnav';
  theme: TenantTheme;
  description: string;
}

export interface TenantsConfig {
  tenants: TenantConfig[];
}

@Injectable({
  providedIn: 'root'
})
export class TenantConfigService {
  private currentTenantSubject = new BehaviorSubject<TenantConfig | null>(null);
  public currentTenant$ = this.currentTenantSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadTenantConfiguration();
  }

  /**
   * Load tenant configuration based on subdomain
   */
  private loadTenantConfiguration(): void {
    this.http.get<TenantsConfig>('assets/config/tenants-config.json').subscribe(
      (config: TenantsConfig) => {
        const subdomain = this.getSubdomain();
        const tenant = config.tenants.find(t => t.subdomain === subdomain);

        if (tenant) {
          this.currentTenantSubject.next(tenant);
          this.applyTenantTheme(tenant);
        } else {
          // Default to first tenant if subdomain doesn't match
          this.currentTenantSubject.next(config.tenants[0]);
          this.applyTenantTheme(config.tenants[0]);
        }
      },
      (error) => {
        console.error('Error loading tenant configuration:', error);
      }
    );
  }

  /**
   * Get subdomain from window location
   */
  private getSubdomain(): string {
    const hostname = window.location.hostname;
    
    // For localhost development: http://localhost:4200 (default to tenant1)
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      // Check URL parameter for development
      const params = new URLSearchParams(window.location.search);
      return params.get('tenant') || 'tenant1';
    }

    // For production: extract subdomain from hostname
    // tenant1.domain.com → tenant1
    // tenant2.domain.com → tenant2
    const parts = hostname.split('.');
    return parts.length > 2 ? parts[0] : 'tenant1';
  }

  /**
   * Apply tenant theme to the document
   */
  private applyTenantTheme(tenant: TenantConfig): void {
    const theme = tenant.theme;
    const root = document.documentElement;

    // Set CSS variables for theming
    root.style.setProperty('--primary-color', theme.primary);
    root.style.setProperty('--secondary-color', theme.secondary);
    root.style.setProperty('--accent-color', theme.accent);
    root.style.setProperty('--background-color', theme.background);
    root.style.setProperty('--text-color', theme.textColor);
  }

  /**
   * Get current tenant configuration
   */
  getCurrentTenant(): TenantConfig | null {
    return this.currentTenantSubject.value;
  }

  /**
   * Get tenant by ID
   */
  getTenantById(id: string, config: TenantsConfig): TenantConfig | undefined {
    return config.tenants.find(t => t.id === id);
  }

  /**
   * Check if layout is sidenav
   */
  isSidenavLayout(): boolean {
    return this.currentTenantSubject.value?.layout === 'sidenav';
  }

  /**
   * Check if layout is topnav
   */
  isTopnavLayout(): boolean {
    return this.currentTenantSubject.value?.layout === 'topnav';
  }
}
