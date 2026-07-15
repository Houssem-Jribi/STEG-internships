import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PublicLayoutComponent } from './core/layout/public-layout/public-layout.component';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { permissionGuard } from './core/guards/permission.guard';
import { UserRole } from './shared/models';

const routes: Routes = [
  // Public portal (wrapped in the public layout)
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./features/public-portal/public-portal.module').then((m) => m.PublicPortalModule),
      },
    ],
  },

  // Authentication (full-page, outside the public layout)
  {
    path: 'connexion',
    loadChildren: () =>
      import('./features/authentication/authentication.module').then((m) => m.AuthenticationModule),
  },

  // Internal application (wrapped in the main layout, requires authentication)
  {
    path: 'app',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'tableau-de-bord', pathMatch: 'full' },
      {
        path: 'tableau-de-bord',
        loadChildren: () =>
          import('./features/dashboard/dashboard.module').then((m) => m.DashboardModule),
      },
      {
        path: 'campagnes',
        loadChildren: () =>
          import('./features/campaigns/campaigns.module').then((m) => m.CampaignsModule),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] },
      },
      {
        path: 'projets-stage',
        loadChildren: () =>
          import('./features/internship-projects/internship-projects.module').then(
            (m) => m.InternshipProjectsModule,
          ),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER, UserRole.SUPERVISOR] },
      },
      {
        path: 'candidatures',
        loadChildren: () =>
          import('./features/applications/applications.module').then((m) => m.ApplicationsModule),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] },
      },
      {
        path: 'entretiens',
        loadChildren: () =>
          import('./features/interviews/interviews.module').then((m) => m.InterviewsModule),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.SUPERVISOR] },
      },
      {
        path: 'affectations',
        loadChildren: () =>
          import('./features/assignments/assignments.module').then((m) => m.AssignmentsModule),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] },
      },
      {
        path: 'stagiaires',
        loadChildren: () =>
          import('./features/interns/interns.module').then((m) => m.InternsModule),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER, UserRole.SUPERVISOR] },
      },
      {
        path: 'taches',
        loadChildren: () =>
          import('./features/tasks/tasks.module').then((m) => m.TasksModule),
      },
      {
        path: 'presence',
        loadChildren: () =>
          import('./features/attendance/attendance.module').then((m) => m.AttendanceModule),
      },
      {
        path: 'documents',
        loadChildren: () =>
          import('./features/documents/documents.module').then((m) => m.DocumentsModule),
      },
      {
        path: 'conventions',
        loadChildren: () =>
          import('./features/agreements/agreements.module').then((m) => m.AgreementsModule),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN] },
      },
      {
        path: 'evaluations',
        loadChildren: () =>
          import('./features/evaluations/evaluations.module').then((m) => m.EvaluationsModule),
      },
      {
        path: 'indemnites',
        loadChildren: () =>
          import('./features/allowances/allowances.module').then((m) => m.AllowancesModule),
        canActivate: [roleGuard, permissionGuard],
        data: {
          roles: [UserRole.HR_OFFICER, UserRole.ADMIN],
          permission: 'allowances.view',
        },
      },
      {
        path: 'attestations',
        loadChildren: () =>
          import('./features/certificates/certificates.module').then((m) => m.CertificatesModule),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN] },
      },
      {
        path: 'archives',
        loadChildren: () =>
          import('./features/archives/archives.module').then((m) => m.ArchivesModule),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] },
      },
      {
        path: 'notifications',
        loadChildren: () =>
          import('./features/notifications/notifications.module').then((m) => m.NotificationsModule),
      },
      {
        path: 'rapports',
        loadChildren: () =>
          import('./features/reports/reports.module').then((m) => m.ReportsModule),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] },
      },
      {
        path: 'administration',
        loadChildren: () =>
          import('./features/administration/administration.module').then((m) => m.AdministrationModule),
        canActivate: [roleGuard],
        data: { roles: [UserRole.ADMIN] },
      },
      {
        path: 'audit',
        loadChildren: () =>
          import('./features/audit/audit.module').then((m) => m.AuditModule),
        canActivate: [roleGuard],
        data: { roles: [UserRole.ADMIN] },
      },
    ],
  },

  // Fallback
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { bindToComponentInputs: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
