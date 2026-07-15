import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';

@Component({
  selector: 'app-application-detail',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './application-detail.component.html',
  styleUrls: ['./application-detail.component.css'],
})
export class ApplicationDetailComponent {
  readonly id = input<string>();
  activeTab = signal('info');
  tabs = [{ key: 'info', label: 'Informations' }, { key: 'docs', label: 'Documents' }, { key: 'history', label: 'Historique' }];
  docs = [
    { name: 'CV_Amina_BenSalem.pdf', size: '245 Ko', date: '15 janv. 2027', status: 'COMPLETE' },
    { name: 'Lettre_motivation.pdf', size: '180 Ko', date: '15 janv. 2027', status: 'COMPLETE' },
    { name: 'Attestation_inscription.pdf', size: '120 Ko', date: '15 janv. 2027', status: 'PENDING' },
  ];
  timeline = [
    { label: 'Candidature soumise', date: '15 janv. 2027 à 10:30', color: 'var(--steg-primary)' },
    { label: 'Dossier en cours de vérification', date: '15 janv. 2027 à 11:00', color: 'var(--steg-warning)' },
  ];
}
