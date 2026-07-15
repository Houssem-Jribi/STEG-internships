import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-tracking',
  standalone: true,
  imports: [FormsModule, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="tracking-layout">
      <div class="tracking-container">
        <h1 class="page-title">Suivi de candidature</h1>
        <p class="page-subtitle">Saisissez votre référence de candidature et votre adresse e-mail pour consulter l'état de votre dossier.</p>
        
        <div class="steg-card search-card">
          <form class="search-form" (ngSubmit)="onSearch()">
            <div class="form-group">
              <label>Référence de candidature *</label>
              <input type="text" [(ngModel)]="ref" name="ref" placeholder="Ex: CAND-2027-00428" required />
            </div>
            <div class="form-group">
              <label>Adresse e-mail *</label>
              <input type="email" [(ngModel)]="email" name="email" placeholder="Celle utilisée lors de la candidature" required />
            </div>
            <button type="submit" class="btn-primary" [disabled]="loading()">
              @if (loading()) { <i class="pi pi-spinner pi-spin"></i> }
              @else { <i class="pi pi-search"></i> }
              Rechercher
            </button>
          </form>
        </div>
        
        @if (result()) {
          <div class="steg-card result-card">
            <div class="result-header">
              <div>
                <h3 class="result-title">Développement d'un système de supervision SCADA</h3>
                <span class="result-meta">Candidat : Amina Ben Salem</span>
              </div>
              <app-status-badge status="SUBMITTED" />
            </div>
            
            <div class="timeline">
              <div class="timeline-item">
                <div class="timeline-icon bg-primary"><i class="pi pi-check"></i></div>
                <div class="timeline-content">
                  <h4>Candidature soumise</h4>
                  <p>Votre dossier a été reçu et enregistré avec succès.</p>
                  <span class="time">15 Janvier 2027</span>
                </div>
              </div>
              <div class="timeline-item pending">
                <div class="timeline-icon bg-light"><i class="pi pi-clock"></i></div>
                <div class="timeline-content">
                  <h4>Examen du dossier</h4>
                  <p>Votre dossier est en cours d'examen par nos équipes RH et techniques.</p>
                </div>
              </div>
              <div class="timeline-item pending">
                <div class="timeline-icon bg-light"><i class="pi pi-calendar"></i></div>
                <div class="timeline-content">
                  <h4>Entretien (si présélectionné)</h4>
                  <p>Vous serez contacté pour un entretien de validation.</p>
                </div>
              </div>
            </div>
            
            <div class="info-alert">
              <i class="pi pi-info-circle"></i>
              <p>Les délais de traitement peuvent varier de 2 à 4 semaines selon le nombre de candidatures reçues. Vous serez notifié par e-mail de tout changement de statut.</p>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .tracking-layout { padding: 4rem 1.5rem; background: var(--steg-background); min-height: calc(100vh - 68px); }
    .tracking-container { max-width: 700px; margin: 0 auto; }
    .page-title { font-size: 2.25rem; font-weight: 800; color: var(--steg-text); text-align: center; margin: 0 0 0.5rem; }
    .page-subtitle { font-size: 1rem; color: var(--steg-text-muted); text-align: center; margin: 0 0 2.5rem; line-height: 1.6; }
    
    .search-card { padding: 2rem; margin-bottom: 2rem; }
    .search-form { display: flex; flex-direction: column; gap: 1.25rem; }
    .form-group label { display: block; font-size: 0.85rem; font-weight: 600; color: var(--steg-text); margin-bottom: 0.4rem; }
    .form-group input { width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--steg-border); border-radius: var(--steg-radius); font-size: 0.9rem; font-family: inherit; outline: none; transition: border-color var(--steg-transition); }
    .form-group input:focus { border-color: var(--steg-primary); }
    .btn-primary { display: flex; align-items: center; justify-content: center; gap: 0.5rem; background: var(--steg-primary); color: white; padding: 0.85rem; border: none; border-radius: var(--steg-radius); font-size: 1rem; font-weight: 600; cursor: pointer; transition: background var(--steg-transition); margin-top: 0.5rem; }
    .btn-primary:hover:not(:disabled) { background: var(--steg-primary-dark); }
    .btn-primary:disabled { opacity: 0.7; cursor: not-allowed; }
    
    .result-card { padding: 2rem; animation: slideUp 0.3s ease-out; }
    @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .result-header { display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 1.5rem; border-bottom: 1px solid var(--steg-border-light); margin-bottom: 2rem; gap: 1rem; }
    .result-title { font-size: 1.1rem; font-weight: 700; margin: 0 0 0.25rem; color: var(--steg-text); }
    .result-meta { font-size: 0.85rem; color: var(--steg-text-muted); }
    
    .timeline { display: flex; flex-direction: column; gap: 1.5rem; position: relative; margin-bottom: 2rem; }
    .timeline::before { content: ''; position: absolute; left: 15px; top: 0; bottom: 0; width: 2px; background: var(--steg-border-light); }
    .timeline-item { display: flex; gap: 1.5rem; position: relative; z-index: 1; }
    .timeline-icon { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 0.85rem; border: 2px solid white; }
    .bg-primary { background: var(--steg-primary); color: white; box-shadow: 0 0 0 4px var(--steg-primary-light); }
    .bg-light { background: var(--steg-background); color: var(--steg-text-light); border-color: var(--steg-border); }
    .timeline-content h4 { font-size: 0.95rem; font-weight: 600; margin: 0 0 0.25rem; color: var(--steg-text); }
    .timeline-content p { font-size: 0.85rem; color: var(--steg-text-muted); margin: 0 0 0.4rem; line-height: 1.5; }
    .time { font-size: 0.75rem; color: var(--steg-text-light); font-weight: 500; }
    .timeline-item.pending .timeline-content h4, .timeline-item.pending .timeline-content p { color: var(--steg-text-light); }
    
    .info-alert { background: var(--steg-primary-light); border: 1px solid #d0e4f5; border-radius: var(--steg-radius); padding: 1rem 1.25rem; display: flex; gap: 0.75rem; align-items: flex-start; }
    .info-alert i { color: var(--steg-primary); font-size: 1.25rem; margin-top: 0.1rem; }
    .info-alert p { font-size: 0.85rem; color: var(--steg-primary-dark); margin: 0; line-height: 1.5; }
    
    @media (max-width: 640px) { .result-header { flex-direction: column; } }
  `],
})
export class TrackingComponent {
  ref = '';
  email = '';
  readonly loading = signal(false);
  readonly result = signal(false);

  onSearch(): void {
    if (!this.ref || !this.email) return;
    this.loading.set(true);
    setTimeout(() => {
      this.loading.set(false);
      this.result.set(true);
    }, 800);
  }
}
