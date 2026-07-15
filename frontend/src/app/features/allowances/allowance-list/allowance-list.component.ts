import { Component, ChangeDetectionStrategy } from '@angular/core'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component'; import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
@Component({ selector: 'app-allowance-list', standalone: false,  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './allowance-list.component.html',
  styleUrls: ['./allowance-list.component.css'],
})
export class AllowanceListComponent {
  allowances = [
    { intern: 'Amira Khelifi', period: 'Janvier 2027', amount: 300, paymentDate: '05 fév. 2027', reference: 'PAY-2027-001', status: 'PAID' },
    { intern: 'Youssef Hammami', period: 'Janvier 2027', amount: 300, paymentDate: '—', reference: '—', status: 'PENDING' },
    { intern: 'Sarra Ben Ali', period: 'Janvier 2027', amount: 250, paymentDate: '—', reference: '—', status: 'TO_CALCULATE' },
  ];
}
