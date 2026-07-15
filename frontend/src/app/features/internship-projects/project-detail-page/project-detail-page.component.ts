import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';

@Component({
  selector: 'app-project-detail-page',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-detail-page.component.html',
  styleUrls: ['./project-detail-page.component.css'],
})
export class ProjectDetailPageComponent {
  readonly id = input<string>();
  readonly activeTab = signal('overview');
  tabs = [{ key: 'overview', label: 'Vue d\'ensemble' }, { key: 'applications', label: 'Candidatures' }, { key: 'capacity', label: 'Capacité' }];
  skills = ['SCADA', 'Automatisme', 'IEC 61850', 'Python', 'Base de données temps réel'];
}
