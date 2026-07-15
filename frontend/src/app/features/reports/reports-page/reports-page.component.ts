import { Component, ChangeDetectionStrategy } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-reports-page',
  standalone: true,
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Rapports et statistiques" description="Consultez les indicateurs et exportez les rapports">
        <div class="export-btns">
          <button class="btn-outline"><i class="pi pi-file-pdf"></i> PDF</button>
          <button class="btn-outline"><i class="pi pi-file-excel"></i> Excel</button>
        </div>
      </app-page-header>
      <div class="stats-grid">
        @for (s of stats; track s.label) {
          <div class="stat-card"><span class="sv">{{ s.value }}</span><span class="sl">{{ s.label }}</span></div>
        }
      </div>
      <div class="charts-grid">
        <div class="steg-card"><h3>Candidatures par mois</h3><div class="chart-ph"><i class="pi pi-chart-bar"></i></div></div>
        <div class="steg-card"><h3>Répartition par domaine</h3><div class="chart-ph"><i class="pi pi-chart-pie"></i></div></div>
      </div>
    </div>
  `,
  styles: [`
    .export-btns { display: flex; gap: .35rem; }
    .btn-outline { display: inline-flex; align-items: center; gap: .4rem; padding: .45rem .75rem; border: 1px solid var(--steg-border); border-radius: var(--steg-radius); background: var(--steg-surface); color: var(--steg-text); font-size: .8rem; cursor: pointer; font-family: inherit; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
    .stat-card { background: var(--steg-surface); border: 1px solid var(--steg-border-light); border-radius: var(--steg-radius); padding: 1rem; display: flex; flex-direction: column; }
    .sv { font-size: 1.5rem; font-weight: 700; color: var(--steg-text); }
    .sl { font-size: .7rem; color: var(--steg-text-muted); text-transform: uppercase; font-weight: 600; }
    .charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    .charts-grid h3 { font-size: .9rem; font-weight: 600; margin: 0 0 1rem; }
    .chart-ph { display: flex; align-items: center; justify-content: center; height: 200px; background: var(--steg-background); border-radius: var(--steg-radius); color: var(--steg-text-light); }
    .chart-ph i { font-size: 2rem; }
    @media (max-width: 1024px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } .charts-grid { grid-template-columns: 1fr; } }
  `],
})
export class ReportsPageComponent {
  stats = [
    { label: 'Candidatures totales', value: '156' },
    { label: 'Stages en cours', value: '23' },
    { label: 'Taux acceptation', value: '62%' },
    { label: 'Temps moyen', value: '12j' },
  ];
}
