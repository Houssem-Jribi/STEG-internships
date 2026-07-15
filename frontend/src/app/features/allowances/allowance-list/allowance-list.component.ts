import { Component, ChangeDetectionStrategy } from '@angular/core'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component'; import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
@Component({ selector: 'app-allowance-list', standalone: true, imports: [PageHeaderComponent, StatusBadgeComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="steg-page"><app-page-header title="Indemnités" description="Gestion confidentielle des indemnités de stage — Accès réservé RH" />
    <div class="steg-card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Stagiaire</th><th>Période</th><th>Montant</th><th>Date paiement</th><th>Référence</th><th>Statut</th></tr></thead>
    <tbody>@for (a of allowances; track a.intern) {<tr><td><strong>{{ a.intern }}</strong></td><td>{{ a.period }}</td><td>{{ a.amount }} TND</td><td>{{ a.paymentDate }}</td><td><code class="ref">{{ a.reference }}</code></td><td><app-status-badge [status]="a.status" /></td></tr>}</tbody></table></div></div></div>`,
  styles: [`.table-wrap{overflow-x:auto}.data-table{width:100%;border-collapse:collapse}.data-table th{text-align:left;padding:.6rem .75rem;font-size:.75rem;font-weight:600;text-transform:uppercase;color:var(--steg-text-muted);border-bottom:2px solid var(--steg-border-light)}.data-table td{padding:.7rem .75rem;border-bottom:1px solid var(--steg-border-light);font-size:.85rem}.data-table tbody tr:hover{background:var(--steg-surface-hover)}.ref{font-size:.75rem;background:var(--steg-background);padding:.15rem .4rem;border-radius:4px}`],
})
export class AllowanceListComponent {
  allowances = [
    { intern: 'Amira Khelifi', period: 'Janvier 2027', amount: 300, paymentDate: '05 fév. 2027', reference: 'PAY-2027-001', status: 'PAID' },
    { intern: 'Youssef Hammami', period: 'Janvier 2027', amount: 300, paymentDate: '—', reference: '—', status: 'PENDING' },
    { intern: 'Sarra Ben Ali', period: 'Janvier 2027', amount: 250, paymentDate: '—', reference: '—', status: 'TO_CALCULATE' },
  ];
}
