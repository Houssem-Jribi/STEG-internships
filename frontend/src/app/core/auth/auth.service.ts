import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, delay, throwError } from 'rxjs';
import { User, UserRole } from '../../shared/models';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

const DEMO_USERS: User[] = [
  {
    id: 'u1',
    email: 'rh@steg.tn',
    firstName: 'Sonia',
    lastName: 'Ben Amor',
    role: UserRole.HR_OFFICER,
    phone: '+216 71 000 001',
    organizationUnitId: 'ou1',
    permissions: ['*'],
    isActive: true,
    lastLogin: '2027-01-15T09:30:00',
  },
  {
    id: 'u2',
    email: 'encadrant@steg.tn',
    firstName: 'Mohamed',
    lastName: 'Trabelsi',
    role: UserRole.SUPERVISOR,
    phone: '+216 71 000 002',
    organizationUnitId: 'ou3',
    permissions: [
      'interns.view', 'interns.update', 'tasks.view', 'tasks.create', 'tasks.update',
      'evaluations.view', 'evaluations.create', 'attendance.view', 'attendance.update',
      'documents.view', 'reports.view',
    ],
    isActive: true,
    lastLogin: '2027-01-14T14:00:00',
  },
  {
    id: 'u3',
    email: 'stagiaire@steg.tn',
    firstName: 'Amira',
    lastName: 'Khelifi',
    role: UserRole.INTERN,
    phone: '+216 20 000 003',
    organizationUnitId: 'ou3',
    permissions: [
      'dashboard.view', 'tasks.view', 'documents.view', 'documents.upload',
      'attendance.view', 'evaluations.view',
    ],
    isActive: true,
    lastLogin: '2027-01-15T08:00:00',
  },
  {
    id: 'u4',
    email: 'responsable@steg.tn',
    firstName: 'Karim',
    lastName: 'Bouazizi',
    role: UserRole.UNIT_MANAGER,
    phone: '+216 71 000 004',
    organizationUnitId: 'ou2',
    permissions: [
      'projects.view', 'projects.create', 'projects.update', 'projects.approve',
      'applications.view', 'interns.view', 'assignments.view', 'assignments.create',
      'evaluations.view', 'reports.view', 'capacity.view',
    ],
    isActive: true,
    lastLogin: '2027-01-14T16:45:00',
  },
  {
    id: 'u5',
    email: 'admin@steg.tn',
    firstName: 'Yassine',
    lastName: 'Mansouri',
    role: UserRole.ADMIN,
    phone: '+216 71 000 005',
    organizationUnitId: 'ou1',
    permissions: ['*'],
    isActive: true,
    lastLogin: '2027-01-15T10:00:00',
  },
];

const DEMO_PASSWORD = 'demo123';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUser = signal<User | null>(null);
  private readonly token = signal<string | null>(null);

  readonly user = this.currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this.currentUser() !== null);
  readonly userRole = computed(() => this.currentUser()?.role ?? null);

  constructor(private readonly router: Router) {
    this.restoreSession();
  }

  login(request: LoginRequest): Observable<LoginResponse> {
    const user = DEMO_USERS.find(
      (u) => u.email === request.email
    );

    if (!user || request.password !== DEMO_PASSWORD) {
      return throwError(() => new Error('Identifiants invalides')).pipe(delay(500));
    }

    const response: LoginResponse = {
      user,
      token: `mock-jwt-${user.id}-${Date.now()}`,
    };

    this.currentUser.set(user);
    this.token.set(response.token);
    localStorage.setItem('steg_user', JSON.stringify(user));
    localStorage.setItem('steg_token', response.token);

    return of(response).pipe(delay(500));
  }

  logout(): void {
    this.currentUser.set(null);
    this.token.set(null);
    localStorage.removeItem('steg_user');
    localStorage.removeItem('steg_token');
    this.router.navigate(['/connexion']);
  }

  hasRole(role: UserRole): boolean {
    return this.currentUser()?.role === role;
  }

  hasAnyRole(roles: UserRole[]): boolean {
    const current = this.currentUser()?.role;
    return current ? roles.includes(current) : false;
  }

  hasPermission(permission: string): boolean {
    const perms = this.currentUser()?.permissions ?? [];
    return perms.includes('*') || perms.includes(permission);
  }

  getToken(): string | null {
    return this.token();
  }

  private restoreSession(): void {
    try {
      const stored = localStorage.getItem('steg_user');
      const storedToken = localStorage.getItem('steg_token');
      if (stored && storedToken) {
        this.currentUser.set(JSON.parse(stored) as User);
        this.token.set(storedToken);
      }
    } catch {
      localStorage.removeItem('steg_user');
      localStorage.removeItem('steg_token');
    }
  }
}
