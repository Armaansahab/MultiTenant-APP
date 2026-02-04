import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { TenantConfigService } from '@core/services/tenant-config.service';
import { SidenavLayoutComponent } from '@shared/layouts/sidenav-layout/sidenav-layout.component';
import { TopnavLayoutComponent } from '@shared/layouts/topnav-layout/topnav-layout.component';

@Component({
  selector: 'app-layout-wrapper',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidenavLayoutComponent, TopnavLayoutComponent],
  templateUrl: './layout-wrapper.component.html',
  styleUrl: './layout-wrapper.component.css'
})
export class LayoutWrapperComponent implements OnInit {
  layoutType$: Observable<string>;

  constructor(private tenantConfigService: TenantConfigService) {
    this.layoutType$ = this.tenantConfigService.currentTenant$.pipe(
      map(tenant => tenant?.layout || 'sidenav')
    );
  }

  ngOnInit(): void {}
}
