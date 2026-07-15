import { Injectable, computed, inject } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { NavigationItem, UserRole } from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private readonly auth = inject(AuthService);

  readonly items = computed<NavigationItem[]>(() => {
    const role = this.auth.userRole();
    if (!role) return [];
    return this.allItems.filter((item) => this.isVisible(item, role));
  });

  private readonly allItems: NavigationItem[] = [
    {
      label: 'nav.dashboard',
      icon: 'pi pi-home',
      route: '/app/tableau-de-bord',
      group: 'main',
    },
    {
      label: 'nav.campaigns',
      icon: 'pi pi-megaphone',
      route: '/app/campagnes',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER],
      group: 'recruitment',
    },
    {
      label: 'nav.projects',
      icon: 'pi pi-briefcase',
      route: '/app/projets-stage',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER, UserRole.SUPERVISOR],
      group: 'recruitment',
    },
    {
      label: 'nav.applications',
      icon: 'pi pi-inbox',
      route: '/app/candidatures',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER],
      group: 'recruitment',
    },
    {
      label: 'nav.interviews',
      icon: 'pi pi-calendar',
      route: '/app/entretiens',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.SUPERVISOR],
      group: 'recruitment',
    },
    {
      label: 'nav.assignments',
      icon: 'pi pi-users',
      route: '/app/affectations',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER],
      group: 'recruitment',
    },
    {
      label: 'nav.interns',
      icon: 'pi pi-user',
      route: '/app/stagiaires',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER, UserRole.SUPERVISOR],
      group: 'management',
    },
    {
      label: 'nav.tasks',
      icon: 'pi pi-check-square',
      route: '/app/taches',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.SUPERVISOR, UserRole.INTERN],
      group: 'management',
    },
    {
      label: 'nav.attendance',
      icon: 'pi pi-clock',
      route: '/app/presence',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.SUPERVISOR, UserRole.INTERN],
      group: 'management',
    },
    {
      label: 'nav.documents',
      icon: 'pi pi-file',
      route: '/app/documents',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.SUPERVISOR, UserRole.INTERN],
      group: 'management',
    },
    {
      label: 'nav.agreements',
      icon: 'pi pi-file-check',
      route: '/app/conventions',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN],
      group: 'admin',
    },
    {
      label: 'nav.evaluations',
      icon: 'pi pi-star',
      route: '/app/evaluations',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.SUPERVISOR, UserRole.INTERN],
      group: 'management',
    },
    {
      label: 'nav.allowances',
      icon: 'pi pi-wallet',
      route: '/app/indemnites',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN],
      permission: 'allowances.view',
      group: 'admin',
    },
    {
      label: 'nav.certificates',
      icon: 'pi pi-verified',
      route: '/app/attestations',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN],
      group: 'admin',
    },
    {
      label: 'nav.archives',
      icon: 'pi pi-folder',
      route: '/app/archives',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER],
      group: 'admin',
    },
    {
      label: 'nav.reports',
      icon: 'pi pi-chart-bar',
      route: '/app/rapports',
      roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER],
      group: 'reporting',
    },
    {
      label: 'nav.notifications',
      icon: 'pi pi-bell',
      route: '/app/notifications',
      group: 'system',
    },
    {
      label: 'nav.administration',
      icon: 'pi pi-cog',
      route: '/app/administration',
      roles: [UserRole.ADMIN],
      group: 'system',
    },
    {
      label: 'nav.audit',
      icon: 'pi pi-shield',
      route: '/app/audit',
      roles: [UserRole.ADMIN],
      group: 'system',
    },
  ];

  private isVisible(item: NavigationItem, role: UserRole): boolean {
    if (!item.roles || item.roles.length === 0) return true;
    if (!item.roles.includes(role)) return false;
    if (item.permission && !this.auth.hasPermission(item.permission)) return false;
    return true;
  }
}
