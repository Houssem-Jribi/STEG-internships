import { Component, ChangeDetectionStrategy } from '@angular/core'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
@Component({ selector: 'app-attendance-page', standalone: true, imports: [PageHeaderComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="steg-page"><app-page-header title="Présence" description="Suivi de la présence et des absences des stagiaires" />
    <div class="steg-card"><div class="cal-header"><button class="nav-btn" (click)="prevMonth()"><i class="pi pi-chevron-left"></i></button><h3 class="month-title">Janvier 2027</h3><button class="nav-btn" (click)="nextMonth()"><i class="pi pi-chevron-right"></i></button></div>
    <div class="cal-grid"><div class="cal-day-header">Lun</div><div class="cal-day-header">Mar</div><div class="cal-day-header">Mer</div><div class="cal-day-header">Jeu</div><div class="cal-day-header">Ven</div><div class="cal-day-header">Sam</div><div class="cal-day-header">Dim</div>
    @for (d of days; track d.num) { <div class="cal-cell" [class.present]="d.type === 'P'" [class.absent]="d.type === 'A'" [class.late]="d.type === 'R'" [class.weekend]="d.type === 'W'"><span class="day-num">{{ d.num }}</span>@if(d.type === 'P'){<span class="day-label">Présent</span>}@if(d.type === 'A'){<span class="day-label">Absent</span>}@if(d.type === 'R'){<span class="day-label">Retard</span>}</div> }</div>
    <div class="legend"><span class="leg"><span class="dot present"></span> Présent</span><span class="leg"><span class="dot absent"></span> Absent</span><span class="leg"><span class="dot late"></span> Retard</span></div></div></div>`,
  styles: [`
    .cal-header { display: flex; align-items: center; justify-content: center; gap: 1.5rem; margin-bottom: 1.5rem; }
    .month-title { font-size: 1.1rem; font-weight: 600; margin: 0; }
    .nav-btn { background: none; border: 1px solid var(--steg-border); border-radius: var(--steg-radius-sm); padding: 0.35rem 0.5rem; cursor: pointer; color: var(--steg-text-muted); }
    .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
    .cal-day-header { text-align: center; font-size: 0.7rem; font-weight: 600; color: var(--steg-text-muted); text-transform: uppercase; padding: 0.5rem; }
    .cal-cell { padding: 0.5rem; border-radius: var(--steg-radius-sm); min-height: 60px; border: 1px solid var(--steg-border-light); display: flex; flex-direction: column; gap: 0.15rem; }
    .cal-cell.present { background: var(--steg-success-bg); border-color: #c6f6d5; }
    .cal-cell.absent { background: var(--steg-danger-bg); border-color: #fed7d7; }
    .cal-cell.late { background: var(--steg-warning-bg); border-color: #fef3c7; }
    .cal-cell.weekend { background: var(--steg-background); opacity: 0.5; }
    .day-num { font-size: 0.8rem; font-weight: 600; }
    .day-label { font-size: 0.6rem; color: var(--steg-text-muted); }
    .legend { display: flex; gap: 1.5rem; margin-top: 1rem; justify-content: center; }
    .leg { display: flex; align-items: center; gap: 0.3rem; font-size: 0.75rem; color: var(--steg-text-muted); }
    .dot { width: 10px; height: 10px; border-radius: 50%; }
    .dot.present { background: var(--steg-success); }
    .dot.absent { background: var(--steg-danger); }
    .dot.late { background: var(--steg-warning); }
  `],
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
