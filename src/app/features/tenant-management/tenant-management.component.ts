import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TenantService, Tenant } from '@core/services/tenant.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-tenant-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tenant-management.component.html',
  styleUrls: ['./tenant-management.component.css']
})
export class TenantManagementComponent implements OnInit {
  tenants$: Observable<Tenant[]>;
  showForm = false;
  editingId: string | null = null;

  formData: {
    name: string;
    domain: string;
    status: 'active' | 'inactive' | 'suspended';
    planType: 'basic' | 'professional' | 'enterprise';
  } = {
    name: '',
    domain: '',
    status: 'active',
    planType: 'basic'
  };

  constructor(private tenantService: TenantService) {
    this.tenants$ = this.tenantService.getTenants();
  }

  ngOnInit(): void {
    console.log('Tenant Management initialized');
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    this.resetForm();
  }

  saveTenant(): void {
    if (this.formData.name && this.formData.domain) {
      if (this.editingId) {
        this.tenantService.updateTenant(this.editingId, {
          name: this.formData.name,
          domain: this.formData.domain,
          status: this.formData.status,
          planType: this.formData.planType
        });
      } else {
        this.tenantService.createTenant({
          name: this.formData.name,
          domain: this.formData.domain,
          status: this.formData.status,
          planType: this.formData.planType
        });
      }
      this.resetForm();
      this.showForm = false;
    }
  }

  editTenant(tenant: Tenant): void {
    this.editingId = tenant.id;
    this.formData = {
      name: tenant.name,
      domain: tenant.domain,
      status: tenant.status,
      planType: tenant.planType
    };
    this.showForm = true;
  }

  deleteTenant(id: string): void {
    if (confirm('Are you sure you want to delete this tenant?')) {
      this.tenantService.deleteTenant(id);
    }
  }

  private resetForm(): void {
    this.editingId = null;
    this.formData = {
      name: '',
      domain: '',
      status: 'active',
      planType: 'basic'
    };
  }
}
