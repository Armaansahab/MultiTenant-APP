import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TenantService, Tenant } from '@core/services/tenant.service';
import { UserService, User } from '@core/services/user.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentTenant$: Observable<Tenant | null>;
  tenants$: Observable<Tenant[]>;
  users$: Observable<User[]>;
  stats = {
    totalTenants: 0,
    activeUsers: 0,
    inactiveTenants: 0
  };

  constructor(
    private tenantService: TenantService,
    private userService: UserService
  ) {
    this.currentTenant$ = this.tenantService.getCurrentTenant();
    this.tenants$ = this.tenantService.getTenants();
    this.users$ = this.userService.getUsers();
  }

  ngOnInit(): void {
    this.calculateStats();
  }

  private calculateStats(): void {
    this.tenants$.subscribe(tenants => {
      this.stats.totalTenants = tenants.length;
      this.stats.inactiveTenants = tenants.filter(t => t.status !== 'active').length;
    });

    this.users$.subscribe(users => {
      this.stats.activeUsers = users.filter(u => u.isActive).length;
    });
  }
}
