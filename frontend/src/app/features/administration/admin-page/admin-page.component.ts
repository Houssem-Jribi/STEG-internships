import { Component, ChangeDetectionStrategy } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [PageHeaderComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Administration" description="Gérez les utilisateurs, rôles et paramètres système">
        <button class="btn-primary"><i class="pi pi-user-plus"></i> Nouvel utilisateur</button>
      </app-page-header>
      <div class="steg-card">
        <h3>Utilisateurs du système</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Utilisateur</th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Dernière connexion</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (u of users; track u.email) {
                <tr>
                  <td><strong>{{ u.name }}</strong></td>
                  <td>{{ u.email }}</td>
                  <td><span class="role-badge">{{ u.role }}</span></td>
                  <td>{{ u.lastLogin }}</td>
                  <td><app-status-badge [status]="u.status" /></td>
                  <td>
                    <button class="icon-btn" title="Modifier"><i class="pi pi-pencil"></i></button>
                    <button class="icon-btn" title="Désactiver"><i class="pi pi-ban"></i></button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .btn-primary { display: inline-flex; align-items: center; gap: .4rem; padding: .55rem 1rem; background: var(--steg-primary); color: white; border: none; border-radius: var(--steg-radius); font-size: .85rem; font-weight: 500; cursor: pointer; font-family: inherit; }
    .table-wrap { overflow-x: auto; margin-top: 1rem; }
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th { text-align: left; padding: .6rem .75rem; font-size: .75rem; font-weight: 600; text-transform: uppercase; color: var(--steg-text-muted); border-bottom: 2px solid var(--steg-border-light); }
    .data-table td { padding: .7rem .75rem; border-bottom: 1px solid var(--steg-border-light); font-size: .85rem; }
    .data-table tbody tr:hover { background: var(--steg-surface-hover); }
    .role-badge { font-size: .7rem; font-weight: 600; padding: .15rem .4rem; border-radius: 4px; background: var(--steg-background); border: 1px solid var(--steg-border); }
    .icon-btn { background: none; border: 1px solid var(--steg-border-light); border-radius: var(--steg-radius-sm); padding: .35rem; cursor: pointer; color: var(--steg-text-muted); margin-right: .25rem; transition: all var(--steg-transition); }
    .icon-btn:hover { color: var(--steg-primary); border-color: var(--steg-primary); }
  `],
})
export class AdminPageComponent {
  users = [
    { name: 'Khaled Trabelsi', email: 'ktrabelsi@steg.tn', role: 'Administrateur', lastLogin: 'Il y a 5 min', status: 'ACTIVE' },
    { name: 'Sonia Ben Ammar', email: 'sbenammar@steg.tn', role: 'Responsable RH', lastLogin: 'Hier', status: 'ACTIVE' },
    { name: 'Mourad Bouazizi', email: 'mbouazizi@steg.tn', role: 'Encadrant', lastLogin: 'Il y a 2 jours', status: 'ACTIVE' },
  ];
}
