import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth-rbac.service';

@Component({
  selector: 'app-admin-rbac',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-rbac.component.html',
  styleUrls: ['./admin-rbac.component.css']
})
export class AdminRBACComponent implements OnInit {
  currentUser$ = this.authService.currentUser$;

  adminStats = [
    {
      label: 'Total Users',
      value: '24',
      icon: '👥',
      color: '#3b82f6'
    },
    {
      label: 'Active Sessions',
      value: '12',
      icon: '🔐',
      color: '#10b981'
    },
    {
      label: 'System Health',
      value: '98%',
      icon: '❤️',
      color: '#ef4444'
    },
    {
      label: 'Storage Used',
      value: '2.4 GB',
      icon: '💾',
      color: '#f59e0b'
    }
  ];

  adminTasks = [
    'Manage user accounts',
    'Configure system settings',
    'View audit logs',
    'Manage roles and permissions',
    'System maintenance',
    'Generate reports'
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Check if user is admin
    if (!this.authService.isAdmin()) {
      this.router.navigate(['/dashboard']);
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}
