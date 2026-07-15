import { Component, ChangeDetectionStrategy } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-interview-list', standalone: true,
  imports: [PageHeaderComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Entretiens" description="Planifiez et gérez les entretiens avec les candidats">
        <button class="btn-primary"><i class="pi pi-plus"></i> Planifier un entretien</button>
      </app-page-header>
      <div class="steg-card">
        <div class="table-wrap"><table class="data-table"><thead><tr><th>Date</th><th>Heure</th><th>Candidat</th><th>Projet</th><th>Mode</th><th>Statut</th></tr></thead>
          <tbody>
            @for (i of interviews; track i.candidate) {
              <tr><td>{{ i.date }}</td><td>{{ i.time }}</td><td><strong>{{ i.candidate }}</strong></td><td>{{ i.project }}</td><td>{{ i.mode }}</td><td><app-status-badge [status]="i.status" /></td></tr>
            }
          </tbody></table></div>
      </div>
    </div>
  `,
  styles: [`
    .btn-primary { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.55rem 1rem; background: var(--steg-primary); color: white; border: none; border-radius: var(--steg-radius); font-size: 0.85rem; font-weight: 500; cursor: pointer; font-family: inherit; }
    .table-wrap { overflow-x: auto; } .data-table { width: 100%; border-collapse: collapse; }
    .data-table th { text-align: left; padding: 0.6rem 0.75rem; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; color: var(--steg-text-muted); border-bottom: 2px solid var(--steg-border-light); letter-spacing: 0.04em; }
    .data-table td { padding: 0.7rem 0.75rem; border-bottom: 1px solid var(--steg-border-light); font-size: 0.85rem; }
    .data-table tbody tr:hover { background: var(--steg-surface-hover); }
  `],
})
export class InterviewListComponent {
  interviews = [
    { date: '20 janv. 2027', time: '09:00', candidate: 'Amina Ben Salem', project: 'Système SCADA', mode: 'Présentiel', status: 'SCHEDULED' },
    { date: '20 janv. 2027', time: '10:30', candidate: 'Karim Jouini', project: 'Portail RH', mode: 'À distance', status: 'CONFIRMED' },
    { date: '18 janv. 2027', time: '14:00', candidate: 'Fatma Trabelsi', project: 'Système SCADA', mode: 'Présentiel', status: 'COMPLETED' },
  ];
}
