import { Component, ChangeDetectionStrategy } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-assignment-list', standalone: true,
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Affectations" description="Gérez les affectations des stagiaires aux unités organisationnelles">
        <button class="btn-primary"><i class="pi pi-plus"></i> Nouvelle affectation</button>
      </app-page-header>
      <div class="capacity-grid">
        @for (unit of units; track unit.name) {
          <div class="steg-card capacity-card">
            <h4>{{ unit.name }}</h4>
            <div class="capacity-bar-wrap">
              <div class="capacity-bar" [style.width.%]="(unit.used / unit.total) * 100" [class.warning]="unit.used / unit.total > 0.7" [class.danger]="unit.used / unit.total > 0.9"></div>
            </div>
            <span class="capacity-text">{{ unit.used }} / {{ unit.total }} postes utilisés</span>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .btn-primary { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.55rem 1rem; background: var(--steg-primary); color: white; border: none; border-radius: var(--steg-radius); font-size: 0.85rem; font-weight: 500; cursor: pointer; font-family: inherit; }
    .capacity-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem; }
    .capacity-card h4 { font-size: 0.9rem; font-weight: 600; margin: 0 0 0.75rem; color: var(--steg-text); }
    .capacity-bar-wrap { height: 8px; background: var(--steg-border-light); border-radius: 4px; overflow: hidden; margin-bottom: 0.4rem; }
    .capacity-bar { height: 100%; background: var(--steg-primary); border-radius: 4px; transition: width 0.5s ease; }
    .capacity-bar.warning { background: var(--steg-warning); }
    .capacity-bar.danger { background: var(--steg-danger); }
    .capacity-text { font-size: 0.75rem; color: var(--steg-text-muted); }
  `],
})
export class AssignmentListComponent {
  units = [
    { name: 'Dir. Centrale RH', used: 5, total: 8 },
    { name: 'Dir. Distribution Électricité', used: 8, total: 10 },
    { name: 'District Tunis', used: 6, total: 6 },
    { name: 'District Sfax', used: 3, total: 5 },
    { name: 'District Sousse', used: 2, total: 4 },
    { name: 'Dir. Production & Transport Gaz', used: 4, total: 6 },
  ];
}
