import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-reports-page',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './reports-page.component.html',
  styleUrls: ['./reports-page.component.css'],
})
export class ReportsPageComponent {
  stats = [
    { label: 'Candidatures totales', value: '156' },
    { label: 'Stages en cours', value: '23' },
    { label: 'Taux acceptation', value: '62%' },
    { label: 'Temps moyen', value: '12j' },
  ];
}
