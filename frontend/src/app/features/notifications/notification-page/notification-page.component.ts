import { Component, ChangeDetectionStrategy } from '@angular/core'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
@Component({ selector: 'app-notification-page', standalone: true, imports: [PageHeaderComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="steg-page"><app-page-header title="Notifications" description="Consultez vos notifications et alertes"><button class="btn-outline" (click)="markAllRead()"><i class="pi pi-check-circle"></i> Tout marquer comme lu</button></app-page-header>
    <div class="notification-list">@for (n of notifications; track n.title) {
      <div class="notification-item" [class.unread]="!n.read"><div class="notif-icon-wrap" [style.background]="n.bg"><i [class]="n.icon" [style.color]="n.color"></i></div>
      <div class="notif-content"><strong class="notif-title">{{ n.title }}</strong><p class="notif-msg">{{ n.message }}</p><span class="notif-time">{{ n.time }}</span></div>
      @if (!n.read) { <div class="unread-dot"></div> }</div>}</div></div>`,
  styles: [`.btn-outline{display:inline-flex;align-items:center;gap:.4rem;padding:.5rem .9rem;border:1px solid var(--steg-border);border-radius:var(--steg-radius);background:var(--steg-surface);color:var(--steg-text);font-size:.825rem;cursor:pointer;font-family:inherit}.notification-list{display:flex;flex-direction:column;gap:.5rem}.notification-item{display:flex;align-items:flex-start;gap:.75rem;padding:1rem 1.25rem;background:var(--steg-surface);border:1px solid var(--steg-border-light);border-radius:var(--steg-radius-lg);transition:background var(--steg-transition)}.notification-item.unread{background:var(--steg-primary-light);border-color:#d0e4f5}.notification-item:hover{box-shadow:var(--steg-shadow-sm)}.notif-icon-wrap{width:40px;height:40px;border-radius:var(--steg-radius);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:1rem}.notif-content{flex:1;min-width:0}.notif-title{font-size:.875rem;display:block;margin-bottom:.15rem}.notif-msg{font-size:.8rem;color:var(--steg-text-muted);margin:0;line-height:1.4}.notif-time{font-size:.7rem;color:var(--steg-text-light)}.unread-dot{width:8px;height:8px;border-radius:50%;background:var(--steg-primary);flex-shrink:0;margin-top:.35rem}`],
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
