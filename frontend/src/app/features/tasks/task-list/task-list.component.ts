import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

@Component({ selector: 'app-task-list', standalone: false,  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css'],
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
