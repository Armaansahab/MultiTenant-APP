import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { TenantConfigService } from '@core/services/tenant-config.service';
import { AuthService } from '@core/services/auth-rbac.service';

@Component({
  selector: 'app-sidenav-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidenav-layout.component.html',
  styleUrls: ['./sidenav-layout.component.css']
})
export class SidenavLayoutComponent implements OnInit {
  tenantConfig$ = this.tenantConfigService.currentTenant$;
  currentUser$ = this.authService.currentUser$;
  isSidenavOpen = true;

  navItems = [
    { label: 'Dashboard', route: '/dashboard', icon: '📊' },
    { label: 'Admin Panel', route: '/admin', icon: '⚙️' }
  ];

  constructor(
    private tenantConfigService: TenantConfigService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  toggleSidenav(): void {
    this.isSidenavOpen = !this.isSidenavOpen;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
