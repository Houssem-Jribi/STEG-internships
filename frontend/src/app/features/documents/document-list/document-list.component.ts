import { Component, ChangeDetectionStrategy } from '@angular/core'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component'; import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
@Component({ selector: 'app-document-list', standalone: false,  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './document-list.component.html',
  styleUrls: ['./document-list.component.css'],
})
export class DocumentListComponent {
  docs = [
    { name: 'CV_Amira_Khelifi.pdf', category: 'CV', size: '245 Ko', date: '10 janv. 2027', status: 'COMPLETE', icon: 'pi pi-file-pdf' },
    { name: 'Attestation_inscription.pdf', category: 'Attestation', size: '120 Ko', date: '10 janv. 2027', status: 'COMPLETE', icon: 'pi pi-file-pdf' },
    { name: 'CIN.jpg', category: 'Identité', size: '1.2 Mo', date: '10 janv. 2027', status: 'PENDING', icon: 'pi pi-image' },
    { name: 'Convention_stage.pdf', category: 'Convention', size: '350 Ko', date: '15 janv. 2027', status: 'COMPLETE', icon: 'pi pi-file-pdf' },
  ];
}
