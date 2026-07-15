import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({ selector: 'app-task-list', standalone: true, imports: [PageHeaderComponent, StatusBadgeComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Tâches" description="Gérez les tâches et missions des stagiaires">
        <button class="btn-primary"><i class="pi pi-plus"></i> Nouvelle tâche</button>
      </app-page-header>
      <div class="view-toggle"><button class="vt" [class.active]="view() === 'list'" (click)="view.set('list')"><i class="pi pi-list"></i> Liste</button><button class="vt" [class.active]="view() === 'kanban'" (click)="view.set('kanban')"><i class="pi pi-th-large"></i> Kanban</button></div>
      @if (view() === 'list') {
        <div class="steg-card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Tâche</th><th>Stagiaire</th><th>Priorité</th><th>Échéance</th><th>Statut</th></tr></thead>
          <tbody>@for (t of tasks; track t.title) {<tr><td><strong>{{ t.title }}</strong></td><td>{{ t.intern }}</td><td><span class="priority" [attr.data-p]="t.priority">{{ t.priorityLabel }}</span></td><td>{{ t.due }}</td><td><app-status-badge [status]="t.status" /></td></tr>}</tbody></table></div></div>
      } @else {
        <div class="kanban">
          @for (col of kanbanCols; track col.status) {
            <div class="kanban-col"><div class="kanban-header">{{ col.label }} <span class="kanban-count">{{ getTasksByStatus(col.status).length }}</span></div>
              @for (t of getTasksByStatus(col.status); track t.title) {
                <div class="kanban-card"><strong>{{ t.title }}</strong><span class="kanban-intern">{{ t.intern }}</span><span class="kanban-due">{{ t.due }}</span></div>
              }
            </div>
          }
        </div>
      }
    </div>`,
  styles: [`
    .btn-primary { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.55rem 1rem; background: var(--steg-primary); color: white; border: none; border-radius: var(--steg-radius); font-size: 0.85rem; font-weight: 500; cursor: pointer; font-family: inherit; }
    .view-toggle { display: flex; gap: 0; margin-bottom: 1rem; }
    .vt { padding: 0.5rem 1rem; border: 1px solid var(--steg-border); background: var(--steg-surface); color: var(--steg-text-muted); font-size: 0.8rem; cursor: pointer; font-family: inherit; display: flex; align-items: center; gap: 0.3rem; }
    .vt:first-child { border-radius: var(--steg-radius) 0 0 var(--steg-radius); }
    .vt:last-child { border-radius: 0 var(--steg-radius) var(--steg-radius) 0; border-left: none; }
    .vt.active { background: var(--steg-primary); color: white; border-color: var(--steg-primary); }
    .table-wrap { overflow-x: auto; } .data-table { width: 100%; border-collapse: collapse; }
    .data-table th { text-align: left; padding: 0.6rem 0.75rem; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; color: var(--steg-text-muted); border-bottom: 2px solid var(--steg-border-light); }
    .data-table td { padding: 0.7rem 0.75rem; border-bottom: 1px solid var(--steg-border-light); font-size: 0.85rem; }
    .data-table tbody tr:hover { background: var(--steg-surface-hover); }
    .priority { font-size: 0.75rem; font-weight: 600; padding: 0.15rem 0.5rem; border-radius: 20px; }
    .priority[data-p="HIGH"] { background: #FEF2F2; color: var(--steg-danger); }
    .priority[data-p="NORMAL"] { background: #E8F2FA; color: var(--steg-primary); }
    .priority[data-p="LOW"] { background: #F0F4F8; color: var(--steg-text-muted); }
    .priority[data-p="URGENT"] { background: var(--steg-danger); color: white; }
    .kanban { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
    .kanban-col { background: var(--steg-background); border-radius: var(--steg-radius); padding: 0.75rem; min-height: 200px; }
    .kanban-header { font-size: 0.8rem; font-weight: 600; color: var(--steg-text); margin-bottom: 0.75rem; display: flex; align-items: center; gap: 0.4rem; }
    .kanban-count { background: var(--steg-border-light); border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; }
    .kanban-card { background: var(--steg-surface); border: 1px solid var(--steg-border-light); border-radius: var(--steg-radius); padding: 0.75rem; margin-bottom: 0.5rem; display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.825rem; cursor: grab; box-shadow: var(--steg-shadow-sm); }
    .kanban-intern { font-size: 0.7rem; color: var(--steg-text-muted); }
    .kanban-due { font-size: 0.7rem; color: var(--steg-warning); }
    @media (max-width: 1024px) { .kanban { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 640px) { .kanban { grid-template-columns: 1fr; } }
  `],
})
export class TaskListComponent {
  view = signal<'list' | 'kanban'>('list');
  kanbanCols = [{ status: 'TO_DO', label: 'À faire' }, { status: 'IN_PROGRESS', label: 'En cours' }, { status: 'TO_REVIEW', label: 'À valider' }, { status: 'COMPLETED', label: 'Terminé' }];
  tasks = [
    { title: 'Analyse des données de consommation', intern: 'Amira Khelifi', priority: 'HIGH', priorityLabel: 'Haute', due: '20 janv. 2027', status: 'IN_PROGRESS' },
    { title: 'Rédaction rapport hebdomadaire', intern: 'Amira Khelifi', priority: 'NORMAL', priorityLabel: 'Normale', due: '17 janv. 2027', status: 'TO_DO' },
    { title: 'Tests unitaires module auth', intern: 'Youssef Hammami', priority: 'HIGH', priorityLabel: 'Haute', due: '19 janv. 2027', status: 'TO_REVIEW' },
    { title: 'Documentation API', intern: 'Youssef Hammami', priority: 'LOW', priorityLabel: 'Basse', due: '25 janv. 2027', status: 'TO_DO' },
    { title: 'Revue de code sprint 3', intern: 'Sarra Ben Ali', priority: 'NORMAL', priorityLabel: 'Normale', due: '16 janv. 2027', status: 'COMPLETED' },
  ];
  getTasksByStatus(status: string) { return this.tasks.filter(t => t.status === status); }
}
