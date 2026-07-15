import { Component, ChangeDetectionStrategy } from '@angular/core'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component'; import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
@Component({ selector: 'app-evaluation-list', standalone: false,  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './evaluation-list.component.html',
  styleUrls: ['./evaluation-list.component.css'],
})
export class EvaluationListComponent {
  evaluations = [
    { intern: 'Amira Khelifi', type: 'Intermédiaire', evaluator: 'M. Trabelsi', score: 38, max: 45, date: '10 janv. 2027', status: 'COMPLETED' },
    { intern: 'Youssef Hammami', type: 'Initiale', evaluator: 'M. Bouazizi', score: 32, max: 45, date: '08 janv. 2027', status: 'COMPLETED' },
    { intern: 'Sarra Ben Ali', type: 'Finale', evaluator: 'Mme. Mansouri', score: 0, max: 45, date: 'En attente', status: 'PENDING' },
  ];
}
