# Multi-Tenant SaaS Platform

A professional, scalable Angular application designed for building enterprise-grade multi-tenant SaaS solutions.

## 🎯 Overview

This is a comprehensive Angular-based multi-tenant SaaS platform that provides:

- **Multi-Tenant Architecture**: Isolated data and configurations per tenant
- **Authentication & Authorization**: Secure login and role-based access control
- **Tenant Management**: Create, update, and manage multiple tenants with different service plans
- **User Management**: Add, edit, and manage users across tenants with role assignments
- **Dashboard**: Real-time analytics and statistics
- **Settings**: Configurable application and backup settings
- **Responsive Design**: Works seamlessly on all device sizes

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager
- Angular CLI (v17 or higher)

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:4200
   ```

## 📁 Project Structure

```
src/
├── app/
│   ├── core/                    # Core functionality
│   │   ├── services/           # Authentication, Tenant, User services
│   │   ├── guards/             # Route guards
│   │   └── interceptors/       # HTTP interceptors
│   ├── shared/                  # Shared components and modules
│   │   └── components/
│   ├── features/                # Feature modules
│   │   ├── dashboard/          # Dashboard component
│   │   ├── tenant-management/  # Tenant CRUD operations
│   │   ├── user-management/    # User CRUD operations
│   │   └── settings/           # Application settings
│   ├── app.component.ts        # Root component
│   └── app.routes.ts           # Route configuration
├── assets/                      # Static assets
├── environments/                # Environment configurations
├── main.ts                      # Application bootstrap
├── index.html                   # HTML template
└── styles.css                   # Global styles
```

## 🔑 Key Features

### 1. Multi-Tenant Architecture
- Separate data isolation for each tenant
- Tenant-specific configurations
- Plan-based feature access (Basic, Professional, Enterprise)

### 2. Authentication Service
- Mock authentication with JWT tokens
- Token storage and validation
- Auto-logout on 401 errors
- Token refresh functionality

### 3. Tenant Management
- View all tenants with status
- Create new tenants
- Edit tenant details (name, domain, status, plan)
- Delete tenants
- Monitor tenant status (Active, Inactive, Suspended)

### 4. User Management
- Create and assign users to tenants
- Role-based access (Admin, Manager, User)
- User activation/deactivation
- View user details and creation dates

### 5. Dashboard
- Real-time statistics (total tenants, active users)
- Current tenant information display
- Recent users listing
- Status indicators with color coding

### 6. Settings Management
- **General Settings**: Maintenance mode, max users, session timeout
- **Security Settings**: Two-factor authentication options
- **Backup Settings**: Automatic backup configuration and data management
- Tab-based interface for organized settings

## 🛠️ Build & Deployment

### Build for production:
```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Run tests:
```bash
npm test
```

### Lint code:
```bash
npm run lint
```

## 📊 Service Layer

### AuthService
- Handles user authentication
- Manages JWT tokens
- Provides authentication state observables

### TenantService
- CRUD operations for tenants
- Manages current tenant context
- Provides tenant observables

### UserService
- CRUD operations for users
- Filter users by tenant
- User role management

## 🔒 Security Features

- HTTP interceptor for token attachment
- Route guards for protected pages
- Tenant isolation at service level
- Secure session management
- CORS-ready configuration

## 🎨 UI/UX Design

- Modern gradient-based color scheme
- Responsive grid layouts
- Smooth transitions and animations
- Intuitive form handling
- Clear status and role badges
- Professional typography

## 🚦 Available Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/dashboard` | DashboardComponent | View platform statistics |
| `/tenants` | TenantManagementComponent | Manage tenants |
| `/users` | UserManagementComponent | Manage users |
| `/settings` | SettingsComponent | Configure settings |

## 📝 Form Validation

All forms include:
- Required field validation
- Email format validation
- Dropdown selections for predefined values
- Type checking for numerical inputs
- Confirmation dialogs for destructive operations

## 🔄 State Management

The application uses RxJS Observables for state management:
- BehaviorSubjects for current state
- Observable streams for data binding
- Reactive data flow architecture

## 💾 Mock Data

The application comes pre-loaded with mock data:
- 3 sample tenants with different plans
- 3 sample users with different roles
- Demonstrates all CRUD operations

## 🌐 Environment Configuration

Create `src/environments/environment.ts` for development-specific settings:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
```

## 📦 Dependencies

- `@angular/core`: Core Angular framework
- `@angular/common`: Common Angular utilities
- `@angular/forms`: Form handling
- `@angular/router`: Routing
- `rxjs`: Reactive programming library

## 🐛 Troubleshooting

### Port 4200 already in use
```bash
ng serve --port 4300
```

### Clear cache
```bash
rm -rf node_modules/.cache
npm start
```

### Build issues
```bash
npm install
npm run build --configuration production
```

## 📚 Next Steps

1. **Connect to a Backend API**: Replace mock services with actual HTTP calls
2. **Add Database**: Implement persistent storage
3. **Deploy**: Use Docker, AWS, or your preferred hosting platform
4. **Add E2E Tests**: Implement Cypress or Protractor tests
5. **Implement Auth0/Firebase**: Replace mock authentication

## 📄 License

This project is provided as-is for educational and commercial use.

## 👨‍💻 Support

For issues, questions, or suggestions, please reach out to the development team.

---

**Last Updated**: February 2024  
**Version**: 1.0.0
