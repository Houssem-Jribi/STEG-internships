import { Component, ChangeDetectionStrategy } from '@angular/core'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component'; import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
@Component({ selector: 'app-agreement-list', standalone: true, imports: [PageHeaderComponent, StatusBadgeComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="steg-page"><app-page-header title="Conventions de stage" description="Générez et suivez les conventions de stage"><button class="btn-primary"><i class="pi pi-plus"></i> Générer</button></app-page-header>
    <div class="steg-card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Référence</th><th>Stagiaire</th><th>Projet</th><th>Unité</th><th>Statut</th><th>Actions</th></tr></thead>
    <tbody>@for (a of agreements; track a.ref) {<tr><td><code class="ref">{{ a.ref }}</code></td><td>{{ a.intern }}</td><td>{{ a.project }}</td><td>{{ a.unit }}</td><td><app-status-badge [status]="a.status" /></td><td><button class="icon-btn" title="Aperçu"><i class="pi pi-eye"></i></button><button class="icon-btn" title="Envoyer"><i class="pi pi-send"></i></button></td></tr>}</tbody></table></div></div></div>`,
  styles: [`.btn-primary{display:inline-flex;align-items:center;gap:.4rem;padding:.55rem 1rem;background:var(--steg-primary);color:#fff;border:none;border-radius:var(--steg-radius);font-size:.85rem;font-weight:500;cursor:pointer;font-family:inherit}.table-wrap{overflow-x:auto}.data-table{width:100%;border-collapse:collapse}.data-table th{text-align:left;padding:.6rem .75rem;font-size:.75rem;font-weight:600;text-transform:uppercase;color:var(--steg-text-muted);border-bottom:2px solid var(--steg-border-light)}.data-table td{padding:.7rem .75rem;border-bottom:1px solid var(--steg-border-light);font-size:.85rem}.data-table tbody tr:hover{background:var(--steg-surface-hover)}.ref{font-size:.75rem;background:var(--steg-background);padding:.15rem .4rem;border-radius:4px}.icon-btn{background:none;border:1px solid var(--steg-border-light);border-radius:var(--steg-radius-sm);padding:.35rem;cursor:pointer;color:var(--steg-text-muted);transition:all var(--steg-transition);margin-right:.2rem}.icon-btn:hover{color:var(--steg-primary);border-color:var(--steg-primary)}`],
})
export class AgreementListComponent {
  agreements = [
    { ref: 'CONV-2027-001', intern: 'Amira Khelifi', project: 'Portail RH', unit: 'Dir. Centrale RH', status: 'SIGNED' },
    { ref: 'CONV-2027-002', intern: 'Youssef Hammami', project: 'Système SCADA', unit: 'Dir. Distribution', status: 'SENT' },
    { ref: 'CONV-2027-003', intern: 'Sarra Ben Ali', project: 'Audit sécurité', unit: 'District Tunis', status: 'TO_GENERATE' },
  ];
}
