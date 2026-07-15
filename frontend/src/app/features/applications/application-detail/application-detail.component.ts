import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-application-detail',
  standalone: true,
  imports: [PageHeaderComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Candidature CAND-2027-00428" description="Amina Ben Salem — PFE Informatique">
        <div class="action-group">
          <button class="btn-success"><i class="pi pi-check"></i> Présélectionner</button>
          <button class="btn-outline"><i class="pi pi-calendar"></i> Planifier entretien</button>
          <button class="btn-danger-outline"><i class="pi pi-times"></i> Rejeter</button>
        </div>
      </app-page-header>

      <div class="tabs">
        @for (t of tabs; track t.key) {
          <button class="tab" [class.active]="activeTab() === t.key" (click)="activeTab.set(t.key)">{{ t.label }}</button>
        }
      </div>

      <div class="content-grid">
        <div class="steg-card main-content">
          @if (activeTab() === 'info') {
            <div class="detail-grid">
              <div class="detail-field"><span class="df-label">Nom complet</span><span class="df-value">Amina Ben Salem</span></div>
              <div class="detail-field"><span class="df-label">Email</span><span class="df-value">amina.bensalem&#64;enit.utm.tn</span></div>
              <div class="detail-field"><span class="df-label">Téléphone</span><span class="df-value">+216 20 123 456</span></div>
              <div class="detail-field"><span class="df-label">CIN</span><span class="df-value">12345678</span></div>
              <div class="detail-field"><span class="df-label">Université</span><span class="df-value">École Nationale d'Ingénieurs de Tunis</span></div>
              <div class="detail-field"><span class="df-label">Spécialité</span><span class="df-value">Génie logiciel</span></div>
              <div class="detail-field"><span class="df-label">Niveau</span><span class="df-value">3ème année ingénieur</span></div>
              <div class="detail-field"><span class="df-label">Disponibilité</span><span class="df-value">Mars — Août 2027</span></div>
            </div>
            <div style="margin-top: 1.5rem;"><h4 class="section-lbl">Compétences</h4><div class="skill-tags"><span class="skill-tag">Java</span><span class="skill-tag">Angular</span><span class="skill-tag">Spring Boot</span><span class="skill-tag">PostgreSQL</span><span class="skill-tag">Docker</span></div></div>
          }
          @if (activeTab() === 'docs') {
            <div class="doc-list">
              @for (doc of docs; track doc.name) {
                <div class="doc-item"><i class="pi pi-file-pdf doc-icon"></i><div class="doc-info"><span class="doc-name">{{ doc.name }}</span><span class="doc-meta">{{ doc.size }} — {{ doc.date }}</span></div><app-status-badge [status]="doc.status" /></div>
              }
            </div>
          }
          @if (activeTab() === 'history') {
            <div class="timeline">
              @for (event of timeline; track event.date) {
                <div class="timeline-item"><div class="timeline-dot" [style.background]="event.color"></div><div class="timeline-content"><span class="timeline-label">{{ event.label }}</span><span class="timeline-date">{{ event.date }}</span></div></div>
              }
            </div>
          }
        </div>
        <div class="side-panel">
          <div class="steg-card">
            <h4 class="side-title">Statut</h4>
            <app-status-badge status="SUBMITTED" />
            <div style="margin-top: 1rem;"><span class="df-label">Projet</span><p style="font-size: 0.85rem; margin: 0.25rem 0;">Système de supervision SCADA</p></div>
            <div style="margin-top: 0.75rem;"><span class="df-label">Soumise le</span><p style="font-size: 0.85rem; margin: 0.25rem 0;">15 janvier 2027</p></div>
          </div>
          <div class="steg-card">
            <h4 class="side-title">Notes internes</h4>
            <p style="font-size: 0.8rem; color: var(--steg-text-muted); font-style: italic;">Aucune note pour le moment.</p>
            <textarea placeholder="Ajouter une note..." class="note-input" rows="3"></textarea>
            <button class="btn-sm">Ajouter</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .action-group { display: flex; gap: 0.4rem; flex-wrap: wrap; }
    .btn-success { display: inline-flex; align-items: center; gap: 0.3rem; padding: 0.5rem 0.8rem; background: var(--steg-success); color: white; border: none; border-radius: var(--steg-radius); font-size: 0.8rem; font-weight: 500; cursor: pointer; font-family: inherit; }
    .btn-outline { display: inline-flex; align-items: center; gap: 0.3rem; padding: 0.5rem 0.8rem; border: 1px solid var(--steg-border); border-radius: var(--steg-radius); background: var(--steg-surface); color: var(--steg-text); font-size: 0.8rem; cursor: pointer; font-family: inherit; }
    .btn-danger-outline { display: inline-flex; align-items: center; gap: 0.3rem; padding: 0.5rem 0.8rem; border: 1px solid var(--steg-danger); border-radius: var(--steg-radius); background: var(--steg-surface); color: var(--steg-danger); font-size: 0.8rem; cursor: pointer; font-family: inherit; }
    .tabs { display: flex; border-bottom: 2px solid var(--steg-border-light); margin-bottom: 1.5rem; }
    .tab { padding: 0.6rem 1rem; border: none; background: none; font-size: 0.85rem; font-weight: 500; color: var(--steg-text-muted); cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -2px; font-family: inherit; }
    .tab.active { color: var(--steg-primary); border-bottom-color: var(--steg-primary); }
    .content-grid { display: grid; grid-template-columns: 1fr 320px; gap: 1.5rem; }
    .main-content { min-height: 300px; }
    .side-panel { display: flex; flex-direction: column; gap: 1.5rem; }
    .side-title { font-size: 0.85rem; font-weight: 600; margin: 0 0 0.75rem; color: var(--steg-text); }
    .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .detail-field { display: flex; flex-direction: column; gap: 0.15rem; }
    .df-label { font-size: 0.7rem; font-weight: 600; text-transform: uppercase; color: var(--steg-text-muted); letter-spacing: 0.04em; }
    .df-value { font-size: 0.875rem; color: var(--steg-text); }
    .section-lbl { font-size: 0.8rem; font-weight: 600; color: var(--steg-text-muted); text-transform: uppercase; margin: 0 0 0.5rem; }
    .skill-tags { display: flex; flex-wrap: wrap; gap: 0.3rem; }
    .skill-tag { padding: 0.2rem 0.5rem; background: var(--steg-primary-light); color: var(--steg-primary-dark); border-radius: 20px; font-size: 0.75rem; font-weight: 500; }
    .doc-list { display: flex; flex-direction: column; gap: 0.5rem; }
    .doc-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border: 1px solid var(--steg-border-light); border-radius: var(--steg-radius); }
    .doc-icon { font-size: 1.5rem; color: var(--steg-danger); }
    .doc-info { flex: 1; display: flex; flex-direction: column; }
    .doc-name { font-size: 0.85rem; font-weight: 500; }
    .doc-meta { font-size: 0.7rem; color: var(--steg-text-muted); }
    .timeline { display: flex; flex-direction: column; gap: 1rem; padding-left: 1rem; border-left: 2px solid var(--steg-border-light); }
    .timeline-item { display: flex; gap: 0.75rem; align-items: flex-start; position: relative; }
    .timeline-dot { width: 10px; height: 10px; border-radius: 50%; position: absolute; left: -1.35rem; top: 0.2rem; }
    .timeline-content { display: flex; flex-direction: column; }
    .timeline-label { font-size: 0.85rem; font-weight: 500; color: var(--steg-text); }
    .timeline-date { font-size: 0.7rem; color: var(--steg-text-muted); }
    .note-input { width: 100%; padding: 0.5rem; border: 1px solid var(--steg-border); border-radius: var(--steg-radius); font-size: 0.8rem; font-family: inherit; margin: 0.5rem 0; resize: vertical; }
    .btn-sm { padding: 0.35rem 0.75rem; background: var(--steg-primary); color: white; border: none; border-radius: var(--steg-radius-sm); font-size: 0.75rem; cursor: pointer; font-family: inherit; }
    @media (max-width: 1024px) { .content-grid { grid-template-columns: 1fr; } }
    @media (max-width: 768px) { .detail-grid { grid-template-columns: 1fr; } }
  `],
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
