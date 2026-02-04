import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth-rbac.service';
import { TenantConfigService } from '@core/services/tenant-config.service';

@Component({
  selector: 'app-login-rbac',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login-rbac.component.html',
  styleUrls: ['./login-rbac.component.css']
})
export class LoginRBACComponent implements OnInit {
  loginForm!: FormGroup;
  isLoading = false;
  errorMessage = '';
  mockCredentials: any[] = [];
  tenantLogo = '';
  tenantName = '';

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private tenantConfigService: TenantConfigService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadTenantInfo();
    this.mockCredentials = this.authService.getMockCredentials();
  }

  private initializeForm(): void {
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  private loadTenantInfo(): void {
    this.tenantConfigService.currentTenant$.subscribe(tenant => {
      if (tenant) {
        this.tenantLogo = tenant.logo;
        this.tenantName = tenant.name;
      }
    });
  }

  get username() {
    return this.loginForm.get('username');
  }

  get password() {
    return this.loginForm.get('password');
  }

  login(): void {
    this.errorMessage = '';

    if (this.loginForm.invalid) {
      this.errorMessage = 'Please enter valid credentials';
      return;
    }

    this.isLoading = true;
    const credentials = {
      username: this.loginForm.get('username')?.value,
      password: this.loginForm.get('password')?.value
    };

    this.authService.login(credentials).subscribe({
      next: (user) => {
        this.isLoading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Invalid username or password';
      }
    });
  }

  useDemoCredentials(credential: any): void {
    this.loginForm.patchValue({
      username: credential.username,
      password: credential.password
    });
  }

  keydown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.login();
    }
  }
}
