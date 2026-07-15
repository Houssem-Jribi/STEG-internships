import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

@Component({
  selector: 'app-project-list',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.css'],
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
