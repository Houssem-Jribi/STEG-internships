import { Component, ChangeDetectionStrategy } from '@angular/core'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
@Component({ selector: 'app-notification-page', standalone: false,  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './notification-page.component.html',
  styleUrls: ['./notification-page.component.css'],
})
export class NotificationPageComponent {
  notifications = [
    { title: 'Nouvelle candidature', message: 'Amina Ben Salem a soumis une candidature pour le projet Système SCADA.', time: 'Il y a 15 min', read: false, icon: 'pi pi-inbox', color: 'var(--steg-primary)', bg: 'var(--steg-primary-light)' },
    { title: 'Document manquant', message: 'Attestation d\'assurance manquante pour Youssef Hammami.', time: 'Il y a 1 h', read: false, icon: 'pi pi-exclamation-triangle', color: 'var(--steg-warning)', bg: 'var(--steg-warning-bg)' },
    { title: 'Convention signée', message: 'La convention de Amira Khelifi a été signée par toutes les parties.', time: 'Il y a 3 h', read: true, icon: 'pi pi-check-circle', color: 'var(--steg-success)', bg: 'var(--steg-success-bg)' },
    { title: 'Évaluation à compléter', message: 'L\'évaluation finale de Sarra Ben Ali est en attente.', time: 'Hier', read: true, icon: 'pi pi-star', color: 'var(--steg-warning)', bg: 'var(--steg-warning-bg)' },
    { title: 'Attestation générée', message: 'L\'attestation ATT-STEG-2027-00128 a été générée avec succès.', time: 'Hier', read: true, icon: 'pi pi-verified', color: 'var(--steg-success)', bg: 'var(--steg-success-bg)' },
  ];
  markAllRead(): void { this.notifications.forEach(n => n.read = true); }
}
