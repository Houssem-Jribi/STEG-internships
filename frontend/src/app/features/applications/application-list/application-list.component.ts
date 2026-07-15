import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-application-list',
  standalone: true,
  imports: [PageHeaderComponent, StatusBadgeComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Candidatures" description="Suivez et traitez les candidatures reçues">
        <button class="btn-outline"><i class="pi pi-download"></i> Exporter</button>
      </app-page-header>
      <div class="steg-card">
        <div class="table-toolbar">
          <div class="search-box"><i class="pi pi-search"></i><input type="text" placeholder="Rechercher par nom, référence..." (input)="onSearch($event)" /></div>
          <div class="filter-chips">
            @for (s of ['SUBMITTED','UNDER_REVIEW','PRESELECTED','ACCEPTED','REJECTED']; track s) {
              <button class="chip" [class.active]="filter() === s" (click)="toggleFilter(s)">{{ labels[s] }}</button>
            }
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Référence</th><th>Candidat</th><th>Projet</th><th>Université</th><th>Soumise le</th><th>Statut</th><th>Actions</th></tr></thead>
            <tbody>
              @for (a of filtered(); track a.id) {
                <tr>
                  <td><code class="ref">{{ a.ref }}</code></td>
                  <td><strong>{{ a.name }}</strong></td>
                  <td class="text-truncate">{{ a.project }}</td>
                  <td>{{ a.university }}</td>
                  <td>{{ a.date }}</td>
                  <td><app-status-badge [status]="a.status" /></td>
                  <td>
                    <div class="actions">
                      <button class="icon-btn" [routerLink]="['/app/candidatures', a.id]" title="Détails"><i class="pi pi-eye"></i></button>
                      <button class="icon-btn" title="Présélectionner"><i class="pi pi-check"></i></button>
                    </div>
                  </td>
                </tr>
              } @empty { <tr><td colspan="7" class="empty-cell">Aucune candidature</td></tr> }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .btn-outline { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.5rem 0.9rem; border: 1px solid var(--steg-border); border-radius: var(--steg-radius); background: var(--steg-surface); color: var(--steg-text); font-size: 0.825rem; cursor: pointer; font-family: inherit; }
    .table-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.75rem; }
    .search-box { position: relative; }
    .search-box i { position: absolute; left: 0.75rem; top: 50%; transform: translateY(-50%); color: var(--steg-text-light); }
    .search-box input { padding: 0.5rem 0.75rem 0.5rem 2.25rem; border: 1px solid var(--steg-border); border-radius: var(--steg-radius); font-size: 0.85rem; width: 280px; outline: none; font-family: inherit; }
    .filter-chips { display: flex; gap: 0.35rem; flex-wrap: wrap; }
    .chip { padding: 0.3rem 0.65rem; border: 1px solid var(--steg-border); border-radius: 20px; background: var(--steg-surface); color: var(--steg-text-muted); font-size: 0.75rem; font-weight: 500; cursor: pointer; font-family: inherit; transition: all var(--steg-transition); }
    .chip.active { background: var(--steg-primary); color: white; border-color: var(--steg-primary); }
    .table-wrap { overflow-x: auto; }
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th { text-align: left; padding: 0.6rem 0.75rem; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; color: var(--steg-text-muted); border-bottom: 2px solid var(--steg-border-light); letter-spacing: 0.04em; }
    .data-table td { padding: 0.7rem 0.75rem; border-bottom: 1px solid var(--steg-border-light); font-size: 0.85rem; }
    .data-table tbody tr:hover { background: var(--steg-surface-hover); }
    .ref { font-size: 0.75rem; background: var(--steg-background); padding: 0.15rem 0.4rem; border-radius: 4px; }
    .text-truncate { max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .actions { display: flex; gap: 0.25rem; }
    .icon-btn { background: none; border: 1px solid var(--steg-border-light); border-radius: var(--steg-radius-sm); padding: 0.35rem; cursor: pointer; color: var(--steg-text-muted); transition: all var(--steg-transition); }
    .icon-btn:hover { color: var(--steg-primary); border-color: var(--steg-primary); background: var(--steg-primary-light); }
    .empty-cell { text-align: center; color: var(--steg-text-muted); padding: 2rem !important; }
  `],
})
export class ApplicationListComponent {
  labels: Record<string, string> = { SUBMITTED: 'Soumis', UNDER_REVIEW: 'En examen', PRESELECTED: 'Présélectionné', ACCEPTED: 'Accepté', REJECTED: 'Rejeté' };
  filter = signal('');
  data = [
    { id: '1', ref: 'CAND-2027-00428', name: 'Amina Ben Salem', project: 'Système SCADA', university: 'ENIT', date: '15 janv. 2027', status: 'SUBMITTED' },
    { id: '2', ref: 'CAND-2027-00427', name: 'Karim Jouini', project: 'Portail RH interne', university: 'ESPRIT', date: '14 janv. 2027', status: 'UNDER_REVIEW' },
    { id: '3', ref: 'CAND-2027-00426', name: 'Fatma Trabelsi', project: 'Système SCADA', university: 'ENIS', date: '13 janv. 2027', status: 'PRESELECTED' },
    { id: '4', ref: 'CAND-2027-00425', name: 'Mohamed Khelifi', project: 'Audit sécurité', university: 'ISI', date: '12 janv. 2027', status: 'ACCEPTED' },
    { id: '5', ref: 'CAND-2027-00424', name: 'Sarra Mansouri', project: 'Maintenance', university: 'ISET Radès', date: '11 janv. 2027', status: 'REJECTED' },
  ];
  filtered = signal(this.data);

  toggleFilter(s: string): void { this.filter.set(this.filter() === s ? '' : s); this.applyFilter(); }
  onSearch(e: Event): void { const q = (e.target as HTMLInputElement).value.toLowerCase(); this.filtered.set(this.data.filter(a => a.name.toLowerCase().includes(q) || a.ref.toLowerCase().includes(q))); }
  private applyFilter(): void { const f = this.filter(); this.filtered.set(f ? this.data.filter(a => a.status === f) : this.data); }
}
