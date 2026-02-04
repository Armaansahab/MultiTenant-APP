import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User } from '@core/services/user.service';
import { TenantService } from '@core/services/tenant.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css']
})
export class UserManagementComponent implements OnInit {
  users$: Observable<User[]>;
  showForm = false;
  editingId: string | null = null;

  formData: {
    email: string;
    firstName: string;
    lastName: string;
    role: 'admin' | 'manager' | 'user';
    tenantId: string;
    isActive: boolean;
  } = {
    email: '',
    firstName: '',
    lastName: '',
    role: 'user',
    tenantId: '1',
    isActive: true
  };

  constructor(
    private userService: UserService,
    private tenantService: TenantService
  ) {
    this.users$ = this.userService.getUsers();
  }

  ngOnInit(): void {
    console.log('User Management initialized');
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    this.resetForm();
  }

  saveUser(): void {
    if (this.formData.email && this.formData.firstName && this.formData.lastName) {
      if (this.editingId) {
        this.userService.updateUser(this.editingId, {
          email: this.formData.email,
          firstName: this.formData.firstName,
          lastName: this.formData.lastName,
          role: this.formData.role,
          isActive: this.formData.isActive
        });
      } else {
        this.userService.createUser({
          email: this.formData.email,
          firstName: this.formData.firstName,
          lastName: this.formData.lastName,
          role: this.formData.role,
          tenantId: this.formData.tenantId,
          isActive: this.formData.isActive
        });
      }
      this.resetForm();
      this.showForm = false;
    }
  }

  editUser(user: User): void {
    this.editingId = user.id;
    this.formData = {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      tenantId: user.tenantId,
      isActive: user.isActive
    };
    this.showForm = true;
  }

  deleteUser(id: string): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id);
    }
  }

  toggleUserStatus(user: User): void {
    this.userService.updateUser(user.id, { isActive: !user.isActive });
  }

  private resetForm(): void {
    this.editingId = null;
    this.formData = {
      email: '',
      firstName: '',
      lastName: '',
      role: 'user',
      tenantId: '1',
      isActive: true
    };
  }
}
