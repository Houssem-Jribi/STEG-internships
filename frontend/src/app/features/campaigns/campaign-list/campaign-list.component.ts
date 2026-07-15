import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-campaign-list',
  standalone: true,
  imports: [PageHeaderComponent, StatusBadgeComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Campagnes de stage" description="Gérez les campagnes de recrutement de stagiaires">
        <a routerLink="/app/campagnes/nouveau" class="btn-primary">
          <i class="pi pi-plus"></i> Nouvelle campagne
        </a>
      </app-page-header>

      <!-- Stats -->
      <div class="mini-stats">
        <div class="mini-stat"><span class="ms-value">{{ campaigns.length }}</span><span class="ms-label">Total</span></div>
        <div class="mini-stat"><span class="ms-value">{{ campaigns.filter(c => c.status === 'ACTIVE').length }}</span><span class="ms-label">Actives</span></div>
        <div class="mini-stat"><span class="ms-value">{{ campaigns.filter(c => c.status === 'DRAFT').length }}</span><span class="ms-label">Brouillons</span></div>
        <div class="mini-stat"><span class="ms-value">{{ campaigns.filter(c => c.status === 'CLOSED').length }}</span><span class="ms-label">Clôturées</span></div>
      </div>

      <!-- Table -->
      <div class="steg-card">
        <div class="table-toolbar">
          <div class="search-box">
            <i class="pi pi-search"></i>
            <input type="text" placeholder="Rechercher une campagne..." (input)="onSearch($event)" />
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Référence</th>
                <th>Titre</th>
                <th>Projets</th>
                <th>Statut</th>
                <th>Créée le</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (c of filteredCampaigns(); track c.id) {
                <tr>
                  <td><code class="ref">{{ c.reference }}</code></td>
                  <td><a [routerLink]="['/app/campagnes', c.id]" class="steg-link">{{ c.title }}</a></td>
                  <td>{{ c.projectCount }}</td>
                  <td><app-status-badge [status]="c.status" /></td>
                  <td>{{ c.createdAt }}</td>
                  <td>
                    <div class="actions">
                      <button class="icon-btn" title="Voir" [routerLink]="['/app/campagnes', c.id]"><i class="pi pi-eye"></i></button>
                      <button class="icon-btn" title="Modifier"><i class="pi pi-pencil"></i></button>
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr><td colspan="6" class="empty-cell">Aucune campagne trouvée</td></tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .btn-primary {
      display: inline-flex; align-items: center; gap: 0.4rem;
      padding: 0.55rem 1rem; background: var(--steg-primary); color: white;
      border: none; border-radius: var(--steg-radius); font-size: 0.85rem;
      font-weight: 500; cursor: pointer; text-decoration: none; transition: background var(--steg-transition);
    }
    .btn-primary:hover { background: var(--steg-primary-dark); }
    .mini-stats { display: flex; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
    .mini-stat {
      background: var(--steg-surface); border: 1px solid var(--steg-border-light);
      border-radius: var(--steg-radius); padding: 0.75rem 1.25rem;
      display: flex; flex-direction: column; min-width: 100px;
    }
    .ms-value { font-size: 1.25rem; font-weight: 700; color: var(--steg-text); }
    .ms-label { font-size: 0.7rem; color: var(--steg-text-muted); text-transform: uppercase; font-weight: 600; }
    .table-toolbar { display: flex; justify-content: space-between; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem; }
    .search-box {
      position: relative; display: flex; align-items: center;
    }
    .search-box i { position: absolute; left: 0.75rem; color: var(--steg-text-light); font-size: 0.85rem; }
    .search-box input {
      padding: 0.5rem 0.75rem 0.5rem 2.25rem; border: 1px solid var(--steg-border);
      border-radius: var(--steg-radius); font-size: 0.85rem; width: 280px;
      outline: none; font-family: inherit;
    }
    .search-box input:focus { border-color: var(--steg-primary); }
    .table-wrap { overflow-x: auto; }
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th {
      text-align: left; padding: 0.6rem 0.75rem; font-size: 0.75rem;
      font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em;
      color: var(--steg-text-muted); border-bottom: 2px solid var(--steg-border-light);
    }
    .data-table td {
      padding: 0.7rem 0.75rem; border-bottom: 1px solid var(--steg-border-light);
      font-size: 0.85rem; color: var(--steg-text);
    }
    .data-table tbody tr:hover { background: var(--steg-surface-hover); }
    .ref { font-size: 0.75rem; background: var(--steg-background); padding: 0.15rem 0.4rem; border-radius: 4px; }
    .actions { display: flex; gap: 0.25rem; }
    .icon-btn {
      background: none; border: 1px solid var(--steg-border-light); border-radius: var(--steg-radius-sm);
      padding: 0.35rem; cursor: pointer; color: var(--steg-text-muted); transition: all var(--steg-transition);
    }
    .icon-btn:hover { color: var(--steg-primary); border-color: var(--steg-primary); background: var(--steg-primary-light); }
    .empty-cell { text-align: center; color: var(--steg-text-muted); padding: 2rem !important; }

    @media (max-width: 768px) {
      .search-box input { width: 100%; }
    }
  `],
})
export class CampaignListComponent {
  campaigns = [
    { id: '1', reference: 'CAMP-2027-001', title: 'Campagne Été 2027', projectCount: 8, status: 'ACTIVE', createdAt: '01 déc. 2026' },
    { id: '2', reference: 'CAMP-2027-002', title: 'Campagne PFE 2027', projectCount: 12, status: 'ACTIVE', createdAt: '15 nov. 2026' },
    { id: '3', reference: 'CAMP-2026-003', title: 'Campagne Été 2026', projectCount: 6, status: 'CLOSED', createdAt: '01 déc. 2025' },
    { id: '4', reference: 'CAMP-2027-004', title: 'Campagne Initiation 2027', projectCount: 0, status: 'DRAFT', createdAt: '10 janv. 2027' },
  ];

  readonly filteredCampaigns = signal(this.campaigns);

  onSearch(event: Event): void {
    const query = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredCampaigns.set(
      this.campaigns.filter(c => c.title.toLowerCase().includes(query) || c.reference.toLowerCase().includes(query))
    );
  }
}
