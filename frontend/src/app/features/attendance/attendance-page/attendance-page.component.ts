import { Component, ChangeDetectionStrategy } from '@angular/core'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
@Component({ selector: 'app-attendance-page', standalone: false,  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './attendance-page.component.html',
  styleUrls: ['./attendance-page.component.css'],
})
export class AttendancePageComponent {
  days = [
    ...Array.from({length: 3}, (_, i) => ({ num: '', type: 'W' })), // Padding for Jan 2027 starting Wednesday
    { num: '1', type: 'P' }, { num: '2', type: 'P' }, { num: '3', type: 'W' }, { num: '4', type: 'W' },
    { num: '5', type: 'P' }, { num: '6', type: 'P' }, { num: '7', type: 'R' }, { num: '8', type: 'P' }, { num: '9', type: 'P' }, { num: '10', type: 'W' }, { num: '11', type: 'W' },
    { num: '12', type: 'P' }, { num: '13', type: 'A' }, { num: '14', type: 'P' }, { num: '15', type: 'P' }, { num: '16', type: 'P' }, { num: '17', type: 'W' }, { num: '18', type: 'W' },
  ];
  prevMonth(): void {} nextMonth(): void {}
}
