import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { TenantConfigService } from '@core/services/tenant-config.service';
import { AuthService } from '@core/services/auth-rbac.service';

@Component({
  selector: 'app-topnav-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './topnav-layout.component.html',
  styleUrls: ['./topnav-layout.component.css']
})
export class TopnavLayoutComponent implements OnInit {
  tenantConfig$ = this.tenantConfigService.currentTenant$;
  currentUser$ = this.authService.currentUser$;
  isUserMenuOpen = false;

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

  toggleUserMenu(): void {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
