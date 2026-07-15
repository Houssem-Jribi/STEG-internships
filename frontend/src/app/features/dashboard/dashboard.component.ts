import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { UserRole } from '../../shared/models';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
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
