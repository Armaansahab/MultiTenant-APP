import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TenantService, Tenant } from '@core/services/tenant.service';
import { Observable } from 'rxjs';

interface AppSettings {
  maintenanceMode: boolean;
  enableTwoFactor: boolean;
  maxUsers: number;
  sessionTimeout: number;
  backupFrequency: string;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {
  currentTenant$: Observable<Tenant | null>;
  currentTab = 'general';
  
  appSettings: AppSettings = {
    maintenanceMode: false,
    enableTwoFactor: true,
    maxUsers: 100,
    sessionTimeout: 3600,
    backupFrequency: 'daily'
  };

  constructor(private tenantService: TenantService) {
    this.currentTenant$ = this.tenantService.getCurrentTenant();
  }

  ngOnInit(): void {
    console.log('Settings initialized');
  }

  saveSettings(): void {
    console.log('Settings saved:', this.appSettings);
    alert('Settings saved successfully!');
  }

  exportData(): void {
    console.log('Exporting data...');
    alert('Data export initiated. Check your downloads folder.');
  }

  importData(): void {
    console.log('Importing data...');
    alert('Please select a file to import.');
  }
}
