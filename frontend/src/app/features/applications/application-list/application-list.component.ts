import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

@Component({
  selector: 'app-application-list',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './application-list.component.html',
  styleUrls: ['./application-list.component.css'],
})
export class ApplicationListComponent {
  labels: Record<string, string> = { SUBMITTED: 'Soumis', UNDER_REVIEW: 'En examen', PRESELECTED: 'Présélectionné', ACCEPTED: 'Accepté', REJECTED: 'Rejeté' };
  filter = signal('');
  data = [
    { id: '1', ref: 'CAND-2027-00428', name: 'Amina Ben Salem', project: 'Système SCADA', university: 'ENIT', date: '15 janv. 2027', status: 'SUBMITTED' },
    { id: '2', ref: 'CAND-2027-00427', name: 'Karim Jouini', project: 'Portail RH interne', university: 'ESPRIT', date: '14 janv. 2027', status: 'UNDER_REVIEW' },
    { id: '3', ref: 'CAND-2027-00426', name: 'Fatma Trabelsi', project: 'Système SCADA', university: 'ENIS', date: '13 janv. 2027', status: 'PRESELECTED' },
    { id: '4', ref: 'CAND-2027-00425', name: 'Mohamed Khelifi', project: 'Audit sécurité', university: 'ISI', date: '12 janv. 2027', status: 'ACCEPTED' },
    { id: '5', ref: 'CAND-2027-00424', name: 'Sarra Mansouri', project: 'Maintenance', university: 'ISET Radès', date: '11 janv. 2027', status: 'REJECTED' },
  ];
  filtered = signal(this.data);

  toggleFilter(s: string): void { this.filter.set(this.filter() === s ? '' : s); this.applyFilter(); }
  onSearch(e: Event): void { const q = (e.target as HTMLInputElement).value.toLowerCase(); this.filtered.set(this.data.filter(a => a.name.toLowerCase().includes(q) || a.ref.toLowerCase().includes(q))); }
  private applyFilter(): void { const f = this.filter(); this.filtered.set(f ? this.data.filter(a => a.status === f) : this.data); }
}
