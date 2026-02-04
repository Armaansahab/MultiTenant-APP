import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth-rbac.service';
import { TenantConfigService, TenantConfig } from '@core/services/tenant-config.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard-rbac',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-rbac.component.html',
  styleUrls: ['./dashboard-rbac.component.css']
})
export class DashboardRBACComponent implements OnInit {
  currentUser$ = this.authService.currentUser$;
  currentTenant$: Observable<TenantConfig | null>;
  isAdmin = false;

  dashboardCards = [
    {
      id: 1,
      title: 'Admin Dashboard',
      description: 'This card is visible only to Admin users',
      icon: '👨‍💼',
      roles: ['Admin'],
      stats: 'Access Level: Admin Only'
    },
    {
      id: 2,
      title: 'User Analytics',
      description: 'Analytics and insights for all users',
      icon: '📊',
      roles: ['Admin', 'User'],
      stats: 'Visible to: All Users'
    }
  ];

  constructor(
    private authService: AuthService,
    private tenantConfigService: TenantConfigService,
    private router: Router
  ) {
    this.currentTenant$ = this.tenantConfigService.currentTenant$;
  }

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
  }

  /**
   * Filter cards based on user role
   */
  getVisibleCards() {
    return this.dashboardCards.filter(card => {
      const userRole = this.authService.getCurrentUser()?.role;
      return card.roles.includes(userRole!);
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
