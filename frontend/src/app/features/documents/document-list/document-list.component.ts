import { Component, ChangeDetectionStrategy } from '@angular/core'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component'; import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
@Component({ selector: 'app-document-list', standalone: true, imports: [PageHeaderComponent, StatusBadgeComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="steg-page"><app-page-header title="Documents" description="Gestion des documents administratifs et pédagogiques"><button class="btn-primary"><i class="pi pi-upload"></i> Téléverser</button></app-page-header>
    <div class="steg-card"><div class="upload-zone" (dragover)="$event.preventDefault()" (drop)="$event.preventDefault()"><i class="pi pi-cloud-upload upload-icon"></i><p>Glissez-déposez vos fichiers ici ou <button class="upload-link">parcourir</button></p><span class="upload-hint">PDF, DOCX, PNG, JPG — Max 10 Mo</span></div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Document</th><th>Catégorie</th><th>Taille</th><th>Date</th><th>Statut</th><th>Actions</th></tr></thead>
    <tbody>@for (d of docs; track d.name) {<tr><td><div class="doc-name-wrap"><i [class]="d.icon + ' doc-icon'"></i><strong>{{ d.name }}</strong></div></td><td>{{ d.category }}</td><td>{{ d.size }}</td><td>{{ d.date }}</td><td><app-status-badge [status]="d.status" /></td><td><button class="icon-btn" title="Télécharger"><i class="pi pi-download"></i></button><button class="icon-btn" title="Supprimer"><i class="pi pi-trash"></i></button></td></tr>}</tbody></table></div></div></div>`,
  styles: [`
    .btn-primary { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.55rem 1rem; background: var(--steg-primary); color: white; border: none; border-radius: var(--steg-radius); font-size: 0.85rem; font-weight: 500; cursor: pointer; font-family: inherit; }
    .upload-zone { border: 2px dashed var(--steg-border); border-radius: var(--steg-radius-lg); padding: 2rem; text-align: center; margin-bottom: 1.5rem; transition: border-color var(--steg-transition); }
    .upload-zone:hover { border-color: var(--steg-primary); }
    .upload-icon { font-size: 2rem; color: var(--steg-text-light); margin-bottom: 0.5rem; }
    .upload-zone p { font-size: 0.85rem; color: var(--steg-text-muted); margin: 0.5rem 0 0.25rem; }
    .upload-link { background: none; border: none; color: var(--steg-primary); font-weight: 600; cursor: pointer; font-family: inherit; font-size: inherit; text-decoration: underline; }
    .upload-hint { font-size: 0.7rem; color: var(--steg-text-light); }
    .table-wrap { overflow-x: auto; } .data-table { width: 100%; border-collapse: collapse; }
    .data-table th { text-align: left; padding: 0.6rem 0.75rem; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; color: var(--steg-text-muted); border-bottom: 2px solid var(--steg-border-light); }
    .data-table td { padding: 0.7rem 0.75rem; border-bottom: 1px solid var(--steg-border-light); font-size: 0.85rem; }
    .data-table tbody tr:hover { background: var(--steg-surface-hover); }
    .doc-name-wrap { display: flex; align-items: center; gap: 0.5rem; }
    .doc-icon { font-size: 1.2rem; }
    .icon-btn { background: none; border: 1px solid var(--steg-border-light); border-radius: var(--steg-radius-sm); padding: 0.35rem; cursor: pointer; color: var(--steg-text-muted); transition: all var(--steg-transition); margin-right: 0.2rem; }
    .icon-btn:hover { color: var(--steg-primary); border-color: var(--steg-primary); }
  `],
})
export class DocumentListComponent {
  docs = [
    { name: 'CV_Amira_Khelifi.pdf', category: 'CV', size: '245 Ko', date: '10 janv. 2027', status: 'COMPLETE', icon: 'pi pi-file-pdf' },
    { name: 'Attestation_inscription.pdf', category: 'Attestation', size: '120 Ko', date: '10 janv. 2027', status: 'COMPLETE', icon: 'pi pi-file-pdf' },
    { name: 'CIN.jpg', category: 'Identité', size: '1.2 Mo', date: '10 janv. 2027', status: 'PENDING', icon: 'pi pi-image' },
    { name: 'Convention_stage.pdf', category: 'Convention', size: '350 Ko', date: '15 janv. 2027', status: 'COMPLETE', icon: 'pi pi-file-pdf' },
  ];
}
