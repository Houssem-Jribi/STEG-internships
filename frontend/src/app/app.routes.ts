import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { permissionGuard } from './core/guards/permission.guard';
import { UserRole } from './shared/models';
import { PublicLayoutComponent } from './core/layout/public-layout/public-layout.component';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';

export const routes: Routes = [
  // Public routes
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/public-portal/home/home.component').then((m) => m.HomeComponent),
      },
      {
        path: 'catalogue',
        loadComponent: () =>
          import('./features/public-portal/catalogue/catalogue.component').then((m) => m.CatalogueComponent),
      },
      {
        path: 'catalogue/:id',
        loadComponent: () =>
          import('./features/public-portal/project-detail/project-detail.component').then((m) => m.ProjectDetailComponent),
      },
      {
        path: 'postuler/:projectId',
        loadComponent: () =>
          import('./features/public-portal/apply/apply.component').then((m) => m.ApplyComponent),
      },
      {
        path: 'suivi',
        loadComponent: () =>
          import('./features/public-portal/tracking/tracking.component').then((m) => m.TrackingComponent),
      },
      {
        path: 'verification-attestation',
        loadComponent: () =>
          import('./features/public-portal/certificate-verification/certificate-verification.component').then((m) => m.CertificateVerificationComponent),
      },
    ],
  },
  // Login
  {
    path: 'connexion',
    loadComponent: () =>
      import('./features/authentication/login/login.component').then((m) => m.LoginComponent),
  },
  // Internal app routes
  {
    path: 'app',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'tableau-de-bord', pathMatch: 'full' },
      {
        path: 'tableau-de-bord',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'campagnes',
        loadComponent: () =>
          import('./features/campaigns/campaign-list/campaign-list.component').then((m) => m.CampaignListComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] },
      },
      {
        path: 'campagnes/nouveau',
        loadComponent: () =>
          import('./features/campaigns/campaign-form/campaign-form.component').then((m) => m.CampaignFormComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN] },
      },
      {
        path: 'campagnes/:id',
        loadComponent: () =>
          import('./features/campaigns/campaign-detail/campaign-detail.component').then((m) => m.CampaignDetailComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] },
      },
      {
        path: 'projets-stage',
        loadComponent: () =>
          import('./features/internship-projects/project-list/project-list.component').then((m) => m.ProjectListComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER, UserRole.SUPERVISOR] },
      },
      {
        path: 'projets-stage/nouveau',
        loadComponent: () =>
          import('./features/internship-projects/project-form/project-form.component').then((m) => m.ProjectFormComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] },
      },
      {
        path: 'projets-stage/:id',
        loadComponent: () =>
          import('./features/internship-projects/project-detail-page/project-detail-page.component').then((m) => m.ProjectDetailPageComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER, UserRole.SUPERVISOR] },
      },
      {
        path: 'candidatures',
        loadComponent: () =>
          import('./features/applications/application-list/application-list.component').then((m) => m.ApplicationListComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] },
      },
      {
        path: 'candidatures/:id',
        loadComponent: () =>
          import('./features/applications/application-detail/application-detail.component').then((m) => m.ApplicationDetailComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] },
      },
      {
        path: 'entretiens',
        loadComponent: () =>
          import('./features/interviews/interview-list/interview-list.component').then((m) => m.InterviewListComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.SUPERVISOR] },
      },
      {
        path: 'affectations',
        loadComponent: () =>
          import('./features/assignments/assignment-list/assignment-list.component').then((m) => m.AssignmentListComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] },
      },
      {
        path: 'stagiaires',
        loadComponent: () =>
          import('./features/interns/intern-list/intern-list.component').then((m) => m.InternListComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER, UserRole.SUPERVISOR] },
      },
      {
        path: 'stagiaires/:id',
        loadComponent: () =>
          import('./features/interns/intern-profile/intern-profile.component').then((m) => m.InternProfileComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER, UserRole.SUPERVISOR] },
      },
      {
        path: 'taches',
        loadComponent: () =>
          import('./features/tasks/task-list/task-list.component').then((m) => m.TaskListComponent),
      },
      {
        path: 'presence',
        loadComponent: () =>
          import('./features/attendance/attendance-page/attendance-page.component').then((m) => m.AttendancePageComponent),
      },
      {
        path: 'documents',
        loadComponent: () =>
          import('./features/documents/document-list/document-list.component').then((m) => m.DocumentListComponent),
      },
      {
        path: 'conventions',
        loadComponent: () =>
          import('./features/agreements/agreement-list/agreement-list.component').then((m) => m.AgreementListComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN] },
      },
      {
        path: 'evaluations',
        loadComponent: () =>
          import('./features/evaluations/evaluation-list/evaluation-list.component').then((m) => m.EvaluationListComponent),
      },
      {
        path: 'indemnites',
        loadComponent: () =>
          import('./features/allowances/allowance-list/allowance-list.component').then((m) => m.AllowanceListComponent),
        canActivate: [roleGuard, permissionGuard],
        data: {
          roles: [UserRole.HR_OFFICER, UserRole.ADMIN],
          permission: 'allowances.view',
        },
      },
      {
        path: 'attestations',
        loadComponent: () =>
          import('./features/certificates/certificate-list/certificate-list.component').then((m) => m.CertificateListComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN] },
      },
      {
        path: 'archives',
        loadComponent: () =>
          import('./features/archives/archive-search/archive-search.component').then((m) => m.ArchiveSearchComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] },
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./features/notifications/notification-page/notification-page.component').then((m) => m.NotificationPageComponent),
      },
      {
        path: 'rapports',
        loadComponent: () =>
          import('./features/reports/reports-page/reports-page.component').then((m) => m.ReportsPageComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] },
      },
      {
        path: 'administration',
        loadComponent: () =>
          import('./features/administration/admin-page/admin-page.component').then((m) => m.AdminPageComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.ADMIN] },
      },
      {
        path: 'audit',
        loadComponent: () =>
          import('./features/audit/audit-log/audit-log.component').then((m) => m.AuditLogComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.ADMIN] },
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
