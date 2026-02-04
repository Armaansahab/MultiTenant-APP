import { Routes } from '@angular/router';
import { LoginRBACComponent } from '@features/login-rbac/login-rbac.component';
import { DashboardRBACComponent } from '@features/dashboard-rbac/dashboard-rbac.component';
import { AdminRBACComponent } from '@features/admin-rbac/admin-rbac.component';
import { authGuard, roleGuard } from '@core/guards/rbac.guard';
import { LayoutWrapperComponent } from '@shared/layouts/layout-wrapper/layout-wrapper.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginRBACComponent
  },
  {
    path: '',
    component: LayoutWrapperComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        component: DashboardRBACComponent
      },
      {
        path: 'admin',
        component: AdminRBACComponent,
        canActivate: [roleGuard]
      }
    ]
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
