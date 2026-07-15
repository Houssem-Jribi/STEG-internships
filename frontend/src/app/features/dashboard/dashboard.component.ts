import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { UserRole } from '../../shared/models';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [PageHeaderComponent, StatCardComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header
        [title]="getGreeting()"
        [description]="getDashboardDescription()"
      />

      <!-- Stats -->
      <div class="stats-grid">
        @for (stat of getStats(); track stat.label) {
          <app-stat-card
            [label]="stat.label"
            [value]="stat.value"
            [icon]="stat.icon"
            [iconColor]="stat.iconColor"
            [iconBg]="stat.iconBg"
            [change]="stat.change"
          />
        }
      </div>

      <div class="dashboard-grid">
        <!-- Recent items -->
        <div class="steg-card dashboard-main">
          <h3 class="card-title">{{ getRecentTitle() }}</h3>
          <div class="recent-list">
            @for (item of getRecentItems(); track item.id) {
              <div class="recent-item">
                <div class="recent-item-info">
                  <span class="recent-item-ref">{{ item.reference }}</span>
                  <span class="recent-item-title">{{ item.title }}</span>
                  <span class="recent-item-date">{{ item.date }}</span>
                </div>
                <app-status-badge [status]="item.status" />
              </div>
            }
          </div>
        </div>

        <!-- Quick actions + Activity -->
        <div class="dashboard-side">
          <div class="steg-card">
            <h3 class="card-title">Actions rapides</h3>
            <div class="quick-actions">
              @for (action of getQuickActions(); track action.label) {
                <button class="quick-action-btn">
                  <i [class]="action.icon"></i>
                  {{ action.label }}
                </button>
              }
            </div>
          </div>

          <div class="steg-card">
            <h3 class="card-title">Activité récente</h3>
            <div class="activity-list">
              @for (activity of recentActivities; track activity.text) {
                <div class="activity-item">
                  <div class="activity-dot" [style.background]="activity.color"></div>
                  <div>
                    <span class="activity-text">{{ activity.text }}</span>
                    <span class="activity-time">{{ activity.time }}</span>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
      margin-bottom: 1.5rem;
    }
    .dashboard-grid {
      display: grid;
      grid-template-columns: 1fr 360px;
      gap: 1.5rem;
    }
    .dashboard-side {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .card-title {
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--steg-text);
      margin: 0 0 1rem;
    }
    .recent-list {
      display: flex;
      flex-direction: column;
    }
    .recent-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 0;
      border-bottom: 1px solid var(--steg-border-light);
    }
    .recent-item:last-child { border-bottom: none; }
    .recent-item-info {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
    }
    .recent-item-ref {
      font-size: 0.7rem;
      font-weight: 600;
      color: var(--steg-primary);
      font-family: monospace;
    }
    .recent-item-title {
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--steg-text);
    }
    .recent-item-date {
      font-size: 0.7rem;
      color: var(--steg-text-muted);
    }
    .quick-actions {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }
    .quick-action-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.6rem 0.75rem;
      border: 1px solid var(--steg-border-light);
      border-radius: var(--steg-radius);
      background: var(--steg-surface);
      color: var(--steg-text);
      font-size: 0.825rem;
      font-weight: 500;
      cursor: pointer;
      transition: all var(--steg-transition);
      font-family: inherit;
      text-align: left;
    }
    .quick-action-btn:hover {
      border-color: var(--steg-primary);
      background: var(--steg-primary-light);
      color: var(--steg-primary);
    }
    .quick-action-btn i { font-size: 0.9rem; color: var(--steg-primary); }
    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .activity-item {
      display: flex;
      gap: 0.6rem;
      align-items: flex-start;
    }
    .activity-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      margin-top: 0.35rem;
      flex-shrink: 0;
    }
    .activity-text {
      font-size: 0.8rem;
      color: var(--steg-text);
      display: block;
    }
    .activity-time {
      font-size: 0.7rem;
      color: var(--steg-text-light);
    }

    @media (max-width: 1280px) {
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
      .dashboard-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 640px) {
      .stats-grid { grid-template-columns: 1fr; }
    }
  `],
})
export class DashboardComponent {
  private readonly auth = inject(AuthService);

  recentActivities = [
    { text: 'Nouvelle candidature reçue — CAND-2027-00428', time: 'Il y a 15 min', color: 'var(--steg-primary)' },
    { text: 'Convention signée — Amira Khelifi', time: 'Il y a 1 h', color: 'var(--steg-success)' },
    { text: 'Évaluation en attente — Mohamed Ben Ali', time: 'Il y a 2 h', color: 'var(--steg-warning)' },
    { text: 'Stage terminé — Youssef Hammami', time: 'Il y a 3 h', color: 'var(--steg-success)' },
    { text: 'Document manquant — Fatma Trabelsi', time: 'Hier', color: 'var(--steg-danger)' },
  ];

  getGreeting(): string {
    const user = this.auth.user();
    return `Bonjour, ${user?.firstName ?? ''} !`;
  }

  getDashboardDescription(): string {
    const role = this.auth.userRole();
    switch (role) {
      case UserRole.HR_OFFICER: return 'Votre espace de gestion des stages et des candidatures';
      case UserRole.SUPERVISOR: return 'Suivez vos stagiaires et leurs activités';
      case UserRole.INTERN: return 'Votre espace stagiaire — consultez vos tâches et documents';
      case UserRole.UNIT_MANAGER: return 'Vue d\'ensemble de votre unité organisationnelle';
      case UserRole.ADMIN: return 'Administration et supervision de la plateforme';
      default: return 'Vue d\'ensemble de votre activité';
    }
  }

  getStats(): Array<{ label: string; value: string | number; icon: string; iconColor: string; iconBg: string; change?: number }> {
    const role = this.auth.userRole();
    if (role === UserRole.INTERN) {
      return [
        { label: 'Progression', value: '65%', icon: 'pi pi-chart-line', iconColor: 'var(--steg-primary)', iconBg: 'var(--steg-primary-light)' },
        { label: 'Tâches en cours', value: 3, icon: 'pi pi-check-square', iconColor: 'var(--steg-warning)', iconBg: 'var(--steg-warning-bg)' },
        { label: 'Documents', value: 5, icon: 'pi pi-file', iconColor: 'var(--steg-success)', iconBg: 'var(--steg-success-bg)' },
        { label: 'Jours restants', value: 42, icon: 'pi pi-calendar', iconColor: 'var(--steg-danger)', iconBg: 'var(--steg-danger-bg)' },
      ];
    }
    if (role === UserRole.SUPERVISOR) {
      return [
        { label: 'Stagiaires actifs', value: 4, icon: 'pi pi-users', iconColor: 'var(--steg-primary)', iconBg: 'var(--steg-primary-light)' },
        { label: 'Tâches à valider', value: 6, icon: 'pi pi-check-square', iconColor: 'var(--steg-warning)', iconBg: 'var(--steg-warning-bg)' },
        { label: 'Évaluations', value: 2, icon: 'pi pi-star', iconColor: 'var(--steg-danger)', iconBg: 'var(--steg-danger-bg)' },
        { label: 'Rapports récents', value: 3, icon: 'pi pi-file-edit', iconColor: 'var(--steg-success)', iconBg: 'var(--steg-success-bg)' },
      ];
    }
    if (role === UserRole.UNIT_MANAGER) {
      return [
        { label: 'Projets actifs', value: 5, icon: 'pi pi-briefcase', iconColor: 'var(--steg-primary)', iconBg: 'var(--steg-primary-light)' },
        { label: 'Capacité utilisée', value: '12/18', icon: 'pi pi-users', iconColor: 'var(--steg-warning)', iconBg: 'var(--steg-warning-bg)' },
        { label: 'Stagiaires', value: 12, icon: 'pi pi-user', iconColor: 'var(--steg-success)', iconBg: 'var(--steg-success-bg)' },
        { label: 'En attente', value: 3, icon: 'pi pi-clock', iconColor: 'var(--steg-danger)', iconBg: 'var(--steg-danger-bg)' },
      ];
    }
    // HR & Admin
    return [
      { label: 'Candidatures reçues', value: 48, icon: 'pi pi-inbox', iconColor: 'var(--steg-primary)', iconBg: 'var(--steg-primary-light)', change: 12 },
      { label: 'Stages en cours', value: 23, icon: 'pi pi-briefcase', iconColor: 'var(--steg-success)', iconBg: 'var(--steg-success-bg)', change: 5 },
      { label: 'Projets publiés', value: 15, icon: 'pi pi-megaphone', iconColor: 'var(--steg-warning)', iconBg: 'var(--steg-warning-bg)' },
      { label: 'Évaluations en attente', value: 7, icon: 'pi pi-star', iconColor: 'var(--steg-danger)', iconBg: 'var(--steg-danger-bg)' },
    ];
  }

  getRecentTitle(): string {
    const role = this.auth.userRole();
    if (role === UserRole.INTERN) return 'Mes tâches récentes';
    if (role === UserRole.SUPERVISOR) return 'Stagiaires et activités';
    return 'Dernières candidatures';
  }

  getRecentItems(): Array<{ id: string; reference: string; title: string; date: string; status: string }> {
    const role = this.auth.userRole();
    if (role === UserRole.INTERN) {
      return [
        { id: '1', reference: 'TASK-001', title: 'Analyse des données de consommation', date: '15 janv. 2027', status: 'IN_PROGRESS' },
        { id: '2', reference: 'TASK-002', title: 'Rédaction du rapport hebdomadaire', date: '14 janv. 2027', status: 'TO_DO' },
        { id: '3', reference: 'TASK-003', title: 'Mise à jour de la documentation', date: '13 janv. 2027', status: 'COMPLETED' },
      ];
    }
    return [
      { id: '1', reference: 'CAND-2027-00428', title: 'Amina Ben Salem — PFE Informatique', date: '15 janv. 2027', status: 'SUBMITTED' },
      { id: '2', reference: 'CAND-2027-00427', title: 'Karim Jouini — Stage initiation', date: '14 janv. 2027', status: 'UNDER_REVIEW' },
      { id: '3', reference: 'CAND-2027-00426', title: 'Fatma Trabelsi — PFE Génie électrique', date: '13 janv. 2027', status: 'ACCEPTED' },
      { id: '4', reference: 'CAND-2027-00425', title: 'Mohamed Khelifi — Stage été', date: '12 janv. 2027', status: 'INTERVIEW_SCHEDULED' },
      { id: '5', reference: 'CAND-2027-00424', title: 'Sarra Mansouri — Perfectionnement', date: '11 janv. 2027', status: 'PRESELECTED' },
    ];
  }

  getQuickActions(): Array<{ icon: string; label: string }> {
    const role = this.auth.userRole();
    if (role === UserRole.INTERN) {
      return [
        { icon: 'pi pi-upload', label: 'Soumettre un document' },
        { icon: 'pi pi-file-edit', label: 'Rapport hebdomadaire' },
        { icon: 'pi pi-calendar', label: 'Demande d\'absence' },
      ];
    }
    if (role === UserRole.SUPERVISOR) {
      return [
        { icon: 'pi pi-plus', label: 'Créer une tâche' },
        { icon: 'pi pi-star', label: 'Évaluer un stagiaire' },
        { icon: 'pi pi-check', label: 'Valider un rapport' },
      ];
    }
    return [
      { icon: 'pi pi-plus', label: 'Créer un projet de stage' },
      { icon: 'pi pi-inbox', label: 'Examiner les candidatures' },
      { icon: 'pi pi-file-check', label: 'Générer une convention' },
      { icon: 'pi pi-chart-bar', label: 'Consulter les rapports' },
    ];
  }
}
