import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [PageHeaderComponent, StatusBadgeComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Projets de stage" description="Consultez et gérez les projets de stage disponibles">
        <a routerLink="/app/projets-stage/nouveau" class="btn-primary"><i class="pi pi-plus"></i> Nouveau projet</a>
      </app-page-header>
      <div class="steg-card">
        <div class="table-toolbar">
          <div class="search-box"><i class="pi pi-search"></i><input type="text" placeholder="Rechercher..." (input)="onSearch($event)" /></div>
          <div class="filter-chips">
            @for (s of statuses; track s) {
              <button class="chip" [class.active]="filterStatus() === s" (click)="filterStatus.set(filterStatus() === s ? '' : s)">{{ statusLabels[s] || s }}</button>
            }
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Référence</th><th>Titre</th><th>Unité</th><th>Type</th><th>Postes</th><th>Candidatures</th><th>Date limite</th><th>Statut</th><th>Actions</th></tr></thead>
            <tbody>
              @for (p of filtered(); track p.id) {
                <tr>
                  <td><code class="ref">{{ p.reference }}</code></td>
                  <td><a [routerLink]="['/app/projets-stage', p.id]" class="steg-link">{{ p.title }}</a></td>
                  <td>{{ p.unit }}</td>
                  <td>{{ p.type }}</td>
                  <td>{{ p.positions }}</td>
                  <td>{{ p.applications }}</td>
                  <td>{{ p.deadline }}</td>
                  <td><app-status-badge [status]="p.status" /></td>
                  <td><button class="icon-btn" [routerLink]="['/app/projets-stage', p.id]"><i class="pi pi-eye"></i></button></td>
                </tr>
              } @empty {
                <tr><td colspan="9" class="empty-cell">Aucun projet trouvé</td></tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .btn-primary { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.55rem 1rem; background: var(--steg-primary); color: white; border: none; border-radius: var(--steg-radius); font-size: 0.85rem; font-weight: 500; cursor: pointer; text-decoration: none; }
    .btn-primary:hover { background: var(--steg-primary-dark); }
    .table-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.75rem; }
    .search-box { position: relative; }
    .search-box i { position: absolute; left: 0.75rem; top: 50%; transform: translateY(-50%); color: var(--steg-text-light); font-size: 0.85rem; }
    .search-box input { padding: 0.5rem 0.75rem 0.5rem 2.25rem; border: 1px solid var(--steg-border); border-radius: var(--steg-radius); font-size: 0.85rem; width: 260px; outline: none; font-family: inherit; }
    .filter-chips { display: flex; gap: 0.35rem; flex-wrap: wrap; }
    .chip { padding: 0.3rem 0.65rem; border: 1px solid var(--steg-border); border-radius: 20px; background: var(--steg-surface); color: var(--steg-text-muted); font-size: 0.75rem; font-weight: 500; cursor: pointer; font-family: inherit; transition: all var(--steg-transition); }
    .chip.active { background: var(--steg-primary); color: white; border-color: var(--steg-primary); }
    .chip:hover:not(.active) { border-color: var(--steg-primary); color: var(--steg-primary); }
    .table-wrap { overflow-x: auto; }
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th { text-align: left; padding: 0.6rem 0.75rem; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--steg-text-muted); border-bottom: 2px solid var(--steg-border-light); }
    .data-table td { padding: 0.7rem 0.75rem; border-bottom: 1px solid var(--steg-border-light); font-size: 0.85rem; }
    .data-table tbody tr:hover { background: var(--steg-surface-hover); }
    .ref { font-size: 0.75rem; background: var(--steg-background); padding: 0.15rem 0.4rem; border-radius: 4px; }
    .icon-btn { background: none; border: 1px solid var(--steg-border-light); border-radius: var(--steg-radius-sm); padding: 0.35rem; cursor: pointer; color: var(--steg-text-muted); transition: all var(--steg-transition); }
    .icon-btn:hover { color: var(--steg-primary); border-color: var(--steg-primary); background: var(--steg-primary-light); }
    .empty-cell { text-align: center; color: var(--steg-text-muted); padding: 2rem !important; }
  `],
})
export class ProjectListComponent {
  statuses = ['PUBLISHED', 'DRAFT', 'CLOSED'];
  statusLabels: Record<string, string> = { PUBLISHED: 'Publié', DRAFT: 'Brouillon', CLOSED: 'Clôturé' };
  filterStatus = signal('');
  searchQuery = signal('');

  projects = [
    { id: '1', reference: 'PRJ-2027-001', title: 'Développement d\'un système de supervision SCADA', unit: 'Dir. Distribution Électricité', type: 'PFE', positions: 2, applications: 8, deadline: '28 fév. 2027', status: 'PUBLISHED' },
    { id: '2', reference: 'PRJ-2027-002', title: 'Mise en place d\'un portail RH interne', unit: 'Dir. Centrale RH', type: 'PFE', positions: 1, applications: 5, deadline: '15 mars 2027', status: 'PUBLISHED' },
    { id: '3', reference: 'PRJ-2027-003', title: 'Audit de sécurité réseau', unit: 'District Tunis', type: 'Perfectionnement', positions: 1, applications: 3, deadline: '01 mars 2027', status: 'PUBLISHED' },
    { id: '4', reference: 'PRJ-2027-004', title: 'Optimisation de la maintenance préventive', unit: 'Dir. Production & Transport Gaz', type: 'PFE', positions: 2, applications: 0, deadline: '20 mars 2027', status: 'DRAFT' },
    { id: '5', reference: 'PRJ-2026-010', title: 'Étude de faisabilité énergie solaire', unit: 'District Sfax', type: 'Initiation', positions: 3, applications: 12, deadline: '30 sept. 2026', status: 'CLOSED' },
  ];

  filtered = signal(this.projects);

  onSearch(event: Event): void {
    const q = (event.target as HTMLInputElement).value.toLowerCase();
    this.searchQuery.set(q);
    this.applyFilters();
  }

  private applyFilters(): void {
    let result = this.projects;
    const q = this.searchQuery();
    const s = this.filterStatus();
    if (q) result = result.filter(p => p.title.toLowerCase().includes(q) || p.reference.toLowerCase().includes(q));
    if (s) result = result.filter(p => p.status === s);
    this.filtered.set(result);
  }

  constructor() {
    // Re-filter when filterStatus changes
    const originalSet = this.filterStatus.set.bind(this.filterStatus);
    this.filterStatus.set = (val: string) => { originalSet(val); this.applyFilters(); };
  }
}
