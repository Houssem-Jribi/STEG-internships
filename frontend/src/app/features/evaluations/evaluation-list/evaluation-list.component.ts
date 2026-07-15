import { Component, ChangeDetectionStrategy } from '@angular/core'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component'; import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
@Component({ selector: 'app-evaluation-list', standalone: true, imports: [PageHeaderComponent, StatusBadgeComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="steg-page"><app-page-header title="Évaluations" description="Consultez et complétez les évaluations des stagiaires"><button class="btn-primary"><i class="pi pi-plus"></i> Nouvelle évaluation</button></app-page-header>
    <div class="steg-card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Stagiaire</th><th>Type</th><th>Évaluateur</th><th>Score</th><th>Date</th><th>Statut</th></tr></thead>
    <tbody>@for (e of evaluations; track e.intern) {<tr><td><strong>{{ e.intern }}</strong></td><td>{{ e.type }}</td><td>{{ e.evaluator }}</td><td><div class="score-wrap"><div class="score-bar" [style.width.%]="(e.score / e.max) * 100"></div></div><span class="score-text">{{ e.score }}/{{ e.max }}</span></td><td>{{ e.date }}</td><td><app-status-badge [status]="e.status" /></td></tr>}</tbody></table></div></div></div>`,
  styles: [`.btn-primary{display:inline-flex;align-items:center;gap:.4rem;padding:.55rem 1rem;background:var(--steg-primary);color:#fff;border:none;border-radius:var(--steg-radius);font-size:.85rem;font-weight:500;cursor:pointer;font-family:inherit}.table-wrap{overflow-x:auto}.data-table{width:100%;border-collapse:collapse}.data-table th{text-align:left;padding:.6rem .75rem;font-size:.75rem;font-weight:600;text-transform:uppercase;color:var(--steg-text-muted);border-bottom:2px solid var(--steg-border-light)}.data-table td{padding:.7rem .75rem;border-bottom:1px solid var(--steg-border-light);font-size:.85rem}.data-table tbody tr:hover{background:var(--steg-surface-hover)}.score-wrap{height:6px;background:var(--steg-border-light);border-radius:3px;width:80px;display:inline-block;vertical-align:middle;overflow:hidden}.score-bar{height:100%;background:var(--steg-primary);border-radius:3px}.score-text{font-size:.7rem;color:var(--steg-text-muted);margin-left:.3rem}`],
})
export class EvaluationListComponent {
  evaluations = [
    { intern: 'Amira Khelifi', type: 'Intermédiaire', evaluator: 'M. Trabelsi', score: 38, max: 45, date: '10 janv. 2027', status: 'COMPLETED' },
    { intern: 'Youssef Hammami', type: 'Initiale', evaluator: 'M. Bouazizi', score: 32, max: 45, date: '08 janv. 2027', status: 'COMPLETED' },
    { intern: 'Sarra Ben Ali', type: 'Finale', evaluator: 'Mme. Mansouri', score: 0, max: 45, date: 'En attente', status: 'PENDING' },
  ];
}
