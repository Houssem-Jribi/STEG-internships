import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-intern-list', standalone: true,
  imports: [PageHeaderComponent, StatusBadgeComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Stagiaires" description="Gérez les stagiaires en activité" />
      <div class="steg-card">
        <div class="table-wrap"><table class="data-table"><thead><tr><th>Réf.</th><th>Nom</th><th>Projet</th><th>Unité</th><th>Encadrant</th><th>Période</th><th>Progression</th><th>Statut</th></tr></thead>
          <tbody>
            @for (i of interns; track i.ref) {
              <tr>
                <td><code class="ref">{{ i.ref }}</code></td>
                <td><a [routerLink]="['/app/stagiaires', i.id]" class="steg-link"><strong>{{ i.name }}</strong></a></td>
                <td>{{ i.project }}</td><td>{{ i.unit }}</td><td>{{ i.supervisor }}</td><td>{{ i.period }}</td>
                <td><div class="progress-wrap"><div class="progress-bar" [style.width.%]="i.progress"></div></div><span class="progress-text">{{ i.progress }}%</span></td>
                <td><app-status-badge [status]="i.status" /></td>
              </tr>
            }
          </tbody></table></div>
      </div>
    </div>
  `,
  styles: [`
    .table-wrap { overflow-x: auto; } .data-table { width: 100%; border-collapse: collapse; }
    .data-table th { text-align: left; padding: 0.6rem 0.75rem; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; color: var(--steg-text-muted); border-bottom: 2px solid var(--steg-border-light); letter-spacing: 0.04em; }
    .data-table td { padding: 0.7rem 0.75rem; border-bottom: 1px solid var(--steg-border-light); font-size: 0.85rem; }
    .data-table tbody tr:hover { background: var(--steg-surface-hover); }
    .ref { font-size: 0.75rem; background: var(--steg-background); padding: 0.15rem 0.4rem; border-radius: 4px; }
    .progress-wrap { height: 6px; background: var(--steg-border-light); border-radius: 3px; overflow: hidden; width: 80px; display: inline-block; vertical-align: middle; }
    .progress-bar { height: 100%; background: var(--steg-primary); border-radius: 3px; }
    .progress-text { font-size: 0.7rem; color: var(--steg-text-muted); margin-left: 0.3rem; }
  `],
})
export class InternListComponent {
  interns = [
    { id: '1', ref: 'STG-2027-001', name: 'Amira Khelifi', project: 'Portail RH', unit: 'Dir. Centrale RH', supervisor: 'M. Trabelsi', period: 'Mars — Août 2027', progress: 65, status: 'IN_PROGRESS' },
    { id: '2', ref: 'STG-2027-002', name: 'Youssef Hammami', project: 'Système SCADA', unit: 'Dir. Distribution', supervisor: 'M. Bouazizi', period: 'Fév. — Juil. 2027', progress: 40, status: 'IN_PROGRESS' },
    { id: '3', ref: 'STG-2027-003', name: 'Sarra Ben Ali', project: 'Audit sécurité', unit: 'District Tunis', supervisor: 'Mme. Mansouri', period: 'Janv. — Juin 2027', progress: 90, status: 'IN_PROGRESS' },
  ];
}
