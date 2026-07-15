import { Component, ChangeDetectionStrategy } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-audit-log',
  standalone: true,
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Journal d'audit" description="Traçabilité des actions effectuées sur la plateforme" />
      <div class="steg-card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Horodatage</th>
                <th>Utilisateur</th>
                <th>Action</th>
                <th>Entité</th>
                <th>Adresse IP</th>
              </tr>
            </thead>
            <tbody>
              @for (l of logs; track l.id) {
                <tr>
                  <td>{{ l.timestamp }}</td>
                  <td><strong>{{ l.user }}</strong><br><span style="font-size: 0.7rem; color: var(--steg-text-muted);">{{ l.role }}</span></td>
                  <td><span class="action-badge" [attr.data-type]="l.type">{{ l.action }}</span></td>
                  <td>{{ l.entity }}</td>
                  <td style="font-family: monospace; font-size: 0.75rem;">{{ l.ip }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .table-wrap { overflow-x: auto; }
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th { text-align: left; padding: .6rem .75rem; font-size: .75rem; font-weight: 600; text-transform: uppercase; color: var(--steg-text-muted); border-bottom: 2px solid var(--steg-border-light); }
    .data-table td { padding: .7rem .75rem; border-bottom: 1px solid var(--steg-border-light); font-size: .85rem; }
    .data-table tbody tr:hover { background: var(--steg-surface-hover); }
    .action-badge { font-size: .7rem; font-weight: 600; padding: .15rem .4rem; border-radius: 4px; }
    .action-badge[data-type="CREATE"] { background: var(--steg-success-bg); color: var(--steg-success); }
    .action-badge[data-type="UPDATE"] { background: var(--steg-primary-light); color: var(--steg-primary); }
    .action-badge[data-type="DELETE"] { background: var(--steg-danger-bg); color: var(--steg-danger); }
    .action-badge[data-type="LOGIN"] { background: var(--steg-warning-bg); color: var(--steg-warning); }
  `],
})
export class AuditLogComponent {
  logs = [
    { id: 1, timestamp: '14/07/2026 18:30:12', user: 'Khaled Trabelsi', role: 'Administrateur', action: 'Connexion système', type: 'LOGIN', entity: 'Session', ip: '192.168.1.45' },
    { id: 2, timestamp: '14/07/2026 18:15:00', user: 'Sonia Ben Ammar', role: 'Responsable RH', action: 'Création campagne', type: 'CREATE', entity: 'Campagne PFE 2027', ip: '192.168.1.112' },
    { id: 3, timestamp: '14/07/2026 17:45:33', user: 'Mourad Bouazizi', role: 'Encadrant', action: 'Mise à jour statut', type: 'UPDATE', entity: 'Tâche TASK-001', ip: '10.0.0.5' },
  ];
}
