import { Component, ChangeDetectionStrategy } from '@angular/core'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component'; import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
@Component({ selector: 'app-agreement-list', standalone: false,  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './agreement-list.component.html',
  styleUrls: ['./agreement-list.component.css'],
})
export class AgreementListComponent {
  agreements = [
    { ref: 'CONV-2027-001', intern: 'Amira Khelifi', project: 'Portail RH', unit: 'Dir. Centrale RH', status: 'SIGNED' },
    { ref: 'CONV-2027-002', intern: 'Youssef Hammami', project: 'Système SCADA', unit: 'Dir. Distribution', status: 'SENT' },
    { ref: 'CONV-2027-003', intern: 'Sarra Ben Ali', project: 'Audit sécurité', unit: 'District Tunis', status: 'TO_GENERATE' },
  ];
}
