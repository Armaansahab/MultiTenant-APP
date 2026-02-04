# 🛠️ Development Guide - Multi-Tenant SaaS Platform

## Table of Contents

1. [Setup & Installation](#setup--installation)
2. [Development Workflow](#development-workflow)
3. [Adding New Features](#adding-new-features)
4. [Component Guidelines](#component-guidelines)
5. [Service Architecture](#service-architecture)
6. [Styling Guidelines](#styling-guidelines)
7. [Testing](#testing)
8. [Debugging](#debugging)
9. [Common Tasks](#common-tasks)
10. [Troubleshooting](#troubleshooting)

---

## Setup & Installation

### Initial Setup

```bash
# 1. Navigate to project directory
cd "c:\Users\acer\Desktop\Angular\WEB"

# 2. Install dependencies
npm install

# 3. Start development server
npm start

# 4. Open browser
# Visit http://localhost:4200
```

### Environment Configuration

Edit `src/environments/environment.ts` for development settings:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  appName: 'Multi-Tenant SaaS Platform',
  version: '1.0.0'
};
```

---

## Development Workflow

### Daily Development

1. **Start the development server**:
   ```bash
   npm start
   ```

2. **Open your IDE**:
   ```bash
   code .
   ```

3. **Make changes** - Auto-reload is enabled

4. **Check console** - View any compilation errors

5. **Test changes** - Visit `http://localhost:4200`

### Common Development Commands

```bash
# Start development server with hot reload
npm start

# Build for production
npm run build

# Run tests
npm test

# Lint code
npm run lint

# Watch mode for building
npm run watch
```

---

## Adding New Features

### 1. Creating a New Feature Module

```bash
# Create a new feature folder
mkdir src/app/features/my-feature

# Create files
# my-feature.component.ts
# my-feature.component.html
# my-feature.component.css
```

### 2. Feature Component Template

```typescript
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-feature',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './my-feature.component.html',
  styleUrls: ['./my-feature.component.css']
})
export class MyFeatureComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {
    console.log('Feature initialized');
  }
}
```

### 3. Register Route

Add to `src/app/app.routes.ts`:

```typescript
{
  path: 'my-feature',
  component: MyFeatureComponent
}
```

### 4. Add Navigation Link

Update `src/app/app.component.html`:

```html
<li><a href="/my-feature">My Feature</a></li>
```

---

## Component Guidelines

### Standalone Components

All components use Angular's standalone APIs:

```typescript
@Component({
  selector: 'app-my-component',
  standalone: true,
  imports: [CommonModule, FormsModule],  // Import required modules
  templateUrl: './my-component.html',
  styleUrls: ['./my-component.css']
})
```

### Component Structure

```typescript
export class MyComponent implements OnInit {
  // 1. Observable streams
  data$: Observable<any>;

  // 2. Component state
  isLoading = false;
  selectedId: string | null = null;

  // 3. Form data
  formData = {};

  // 4. Constructor (inject services)
  constructor(private service: MyService) {}

  // 5. Lifecycle hooks
  ngOnInit(): void {
    this.loadData();
  }

  // 6. Public methods
  saveData(): void {
    // Implementation
  }

  // 7. Private helper methods
  private loadData(): void {
    // Implementation
  }
}
```

### Component Naming Convention

- **Components**: `my-feature.component.ts`
- **Templates**: `my-feature.component.html`
- **Styles**: `my-feature.component.css`
- **Tests**: `my-feature.component.spec.ts`

---

## Service Architecture

### Creating a New Service

```typescript
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MyService {
  private dataSubject = new BehaviorSubject<any[]>([]);
  public data$ = this.dataSubject.asObservable();

  constructor() {
    this.loadData();
  }

  getData(): Observable<any[]> {
    return this.data$;
  }

  addData(item: any): void {
    const current = this.dataSubject.value;
    this.dataSubject.next([...current, item]);
  }

  private loadData(): void {
    // Load initial data
  }
}
```

### Service Integration

```typescript
constructor(private myService: MyService) {
  this.data$ = this.myService.getData();
}
```

### Best Practices

✅ Use BehaviorSubject for state management  
✅ Expose Observables for component binding  
✅ Keep services focused and single-responsibility  
✅ Use `providedIn: 'root'` for singleton services  
✅ Handle errors gracefully  
✅ Document public methods  

---

## Styling Guidelines

### CSS Structure

```css
/* 1. Layout */
.container {
  display: flex;
  justify-content: space-between;
}

/* 2. Color & Typography */
.header {
  color: #333;
  font-weight: 600;
}

/* 3. Spacing */
.section {
  margin-bottom: 2rem;
  padding: 1rem;
}

/* 4. Responsive */
@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }
}
```

### Color Scheme

```
Primary: #667eea
Secondary: #764ba2
Success: #4caf50
Danger: #f44336
Warning: #ff9800
Info: #2196f3
Background: #f5f5f5
Text: #333
```

### Responsive Breakpoints

```css
/* Mobile First */
/* Small screens: 0px - 480px */
/* Medium screens: 481px - 768px */
/* Large screens: 769px+ */

@media (max-width: 768px) {
  /* Tablet styles */
}

@media (max-width: 480px) {
  /* Mobile styles */
}
```

---

## Testing

### Unit Tests

Create `my-component.component.spec.ts`:

```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyComponent } from './my-component.component';

describe('MyComponent', () => {
  let component: MyComponent;
  let fixture: ComponentFixture<MyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(MyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load data on init', () => {
    expect(component.data).toBeDefined();
  });
});
```

### Run Tests

```bash
# Run all tests
npm test

# Run tests for specific file
npm test -- my-component.component.spec.ts

# Run with coverage
npm test -- --coverage
```

---

## Debugging

### Browser DevTools

1. **Open DevTools**: `F12` or `Right-click > Inspect`
2. **Console Tab**: View logs and errors
3. **Sources Tab**: Set breakpoints
4. **Network Tab**: Monitor API calls
5. **Angular DevTools**: View component tree

### Console Logging

```typescript
// Development logging
console.log('Data:', this.data);
console.error('Error occurred:', error);
console.warn('Warning:', message);

// Use in component
ngOnInit(): void {
  console.log('Component initialized');
  this.loadData();
}
```

### Visual Studio Code Debugging

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "ng serve",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:4200",
      "webRoot": "${workspaceFolder}",
      "sourceMapPathOverride": {}
    }
  ]
}
```

---

## Common Tasks

### Adding a New HTTP Call

1. **Inject HttpClient**:
```typescript
constructor(private http: HttpClient) {}
```

2. **Create service method**:
```typescript
getTenants(): Observable<Tenant[]> {
  return this.http.get<Tenant[]>('/api/tenants');
}
```

3. **Use in component**:
```typescript
tenants$ = this.tenantService.getTenants();
```

### Adding Form Validation

```typescript
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule]
})
export class MyComponent {
  email = '';
  
  isValidEmail(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email);
  }
}
```

### Adding Route Guard

```typescript
// auth.guard.ts
export const canActivate: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  return authService.isAuthenticated() 
    ? true 
    : inject(Router).createUrlTree(['/login']);
};

// In routes
{
  path: 'protected',
  component: ProtectedComponent,
  canActivate: [authGuard]
}
```

---

## Troubleshooting

### Port 4200 Already in Use

```bash
# Use different port
ng serve --port 4300
```

### Module Not Found Error

```bash
# Reinstall dependencies
rm -r node_modules package-lock.json
npm install
```

### Cache Issues

```bash
# Clear Angular cache
rm -rf .angular/cache

# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

### Compilation Errors

1. **Check TypeScript errors**:
   - VS Code will highlight errors
   - Review browser console
   - Check compiler output

2. **Fix common errors**:
   - Missing imports
   - Typos in variable names
   - Incorrect async pipe usage

### Hot Reload Not Working

```bash
# Stop the server
# Clear cache
npm cache clean --force

# Restart
npm start
```

### ngOnInit Not Called

- Ensure component has `OnInit` interface
- Check lifecycle hooks are correctly typed

```typescript
export class MyComponent implements OnInit {
  ngOnInit(): void {
    // This will be called
  }
}
```

---

## Performance Optimization

### Change Detection

```typescript
import { ChangeDetectionStrategy } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
```

### Lazy Loading Routes

```typescript
{
  path: 'feature',
  loadComponent: () => import('./feature.component')
    .then(m => m.FeatureComponent)
}
```

### Unsubscribing

```typescript
private destroy$ = new Subject<void>();

ngOnInit(): void {
  this.data$
    .pipe(takeUntil(this.destroy$))
    .subscribe(data => this.processData(data));
}

ngOnDestroy(): void {
  this.destroy$.next();
  this.destroy$.complete();
}
```

---

## Code Organization Tips

1. **Keep files small**: Max 400 lines per file
2. **Single responsibility**: One feature per component/service
3. **Clear naming**: Use descriptive names
4. **Document code**: Add JSDoc comments
5. **Organize imports**: Group by type
6. **Use type safety**: Avoid any types

---

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes and commit
git add .
git commit -m "feat: add my feature"

# Push to remote
git push origin feature/my-feature

# Create pull request
# Review and merge
```

---

## Resources

- [Angular Documentation](https://angular.io)
- [RxJS Guide](https://rxjs.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [MDN Web Docs](https://developer.mozilla.org)

---

**Last Updated**: February 2024  
**Version**: 1.0.0
