import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { TenantService } from '@core/services/tenant.service';
import { Observable } from 'rxjs';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-sidenav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.css']
})
export class SidenavComponent implements OnInit {
  @Input() isOpen = true;
  @Output() toggleSidenav = new EventEmitter<void>();

  currentTenant$: Observable<any>;
  
  navItems: NavItem[] = [
    { label: 'Dashboard', icon: '📊', route: '/dashboard' },
    { label: 'Tenants', icon: '🏢', route: '/tenants' },
    { label: 'Users', icon: '👥', route: '/users' },
    { label: 'Settings', icon: '⚙️', route: '/settings' }
  ];

  userMenuOpen = false;

  constructor(
    private authService: AuthService,
    private tenantService: TenantService,
    private router: Router
  ) {
    this.currentTenant$ = this.tenantService.getCurrentTenant();
  }

  ngOnInit(): void {
    console.log('Sidenav initialized');
  }

  toggleUserMenu(): void {
    this.userMenuOpen = !this.userMenuOpen;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  closeSidenav(): void {
    this.toggleSidenav.emit();
  }
}
