import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-intern-list', standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './intern-list.component.html',
  styleUrls: ['./intern-list.component.css'],
})
export class InternListComponent {
  interns = [
    { id: '1', ref: 'STG-2027-001', name: 'Amira Khelifi', project: 'Portail RH', unit: 'Dir. Centrale RH', supervisor: 'M. Trabelsi', period: 'Mars — Août 2027', progress: 65, status: 'IN_PROGRESS' },
    { id: '2', ref: 'STG-2027-002', name: 'Youssef Hammami', project: 'Système SCADA', unit: 'Dir. Distribution', supervisor: 'M. Bouazizi', period: 'Fév. — Juil. 2027', progress: 40, status: 'IN_PROGRESS' },
    { id: '3', ref: 'STG-2027-003', name: 'Sarra Ben Ali', project: 'Audit sécurité', unit: 'District Tunis', supervisor: 'Mme. Mansouri', period: 'Janv. — Juin 2027', progress: 90, status: 'IN_PROGRESS' },
  ];
}
