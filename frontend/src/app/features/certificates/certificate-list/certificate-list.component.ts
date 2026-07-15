import { Component, ChangeDetectionStrategy } from '@angular/core'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component'; import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
@Component({ selector: 'app-certificate-list', standalone: false,  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './certificate-list.component.html',
  styleUrls: ['./certificate-list.component.css'],
})
export class CertificateListComponent {
  certs = [
    { ref: 'ATT-STEG-2027-00128', intern: 'Sarra Ben Ali', project: 'Audit sécurité', period: 'Janv. — Juin 2027', status: 'GENERATED' },
  ];
}
