import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-certificate-verification',
  standalone: true,
  imports: [FormsModule, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="verify-layout">
      <div class="verify-container">
        <div class="header-icon"><i class="pi pi-verified"></i></div>
        <h1 class="page-title">Vérification d'attestation de stage</h1>
        <p class="page-subtitle">Vérifiez l'authenticité d'une attestation de stage émise par la STEG en saisissant le code de vérification unique.</p>
        
        <div class="steg-card search-card">
          <form class="search-form" (ngSubmit)="onVerify()">
            <div class="form-group">
              <label>Code de vérification *</label>
              <input type="text" [(ngModel)]="code" name="code" placeholder="Ex: ATT-STEG-2027-00128" required />
              <span class="hint">Ce code est situé en bas à gauche de l'attestation.</span>
            </div>
            <button type="submit" class="btn-primary" [disabled]="loading()">
              @if (loading()) { <i class="pi pi-spinner pi-spin"></i> }
              @else { <i class="pi pi-shield"></i> }
              Vérifier l'authenticité
            </button>
          </form>
        </div>
        
        @if (result()) {
          <div class="steg-card result-card success">
            <div class="result-icon"><i class="pi pi-check-circle"></i></div>
            <div class="result-content">
              <h3>Attestation authentique</h3>
              <p class="result-desc">Le document portant la référence <strong>{{ code }}</strong> est une attestation officielle délivrée par la STEG.</p>
              
              <div class="cert-details">
                <div class="detail-row"><span class="dl">Stagiaire</span><span class="dv">Sarra Ben Ali</span></div>
                <div class="detail-row"><span class="dl">Type de stage</span><span class="dv">Stage de perfectionnement</span></div>
                <div class="detail-row"><span class="dl">Projet</span><span class="dv">Audit de sécurité réseau</span></div>
                <div class="detail-row"><span class="dl">Période</span><span class="dv">Du 01 Janvier 2027 au 30 Juin 2027</span></div>
                <div class="detail-row"><span class="dl">Structure d'accueil</span><span class="dv">District Tunis</span></div>
                <div class="detail-row"><span class="dl">Date de délivrance</span><span class="dv">05 Juillet 2027</span></div>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .verify-layout { padding: 4rem 1.5rem; background: var(--steg-background); min-height: calc(100vh - 68px); display: flex; flex-direction: column; align-items: center; }
    .verify-container { max-width: 650px; width: 100%; display: flex; flex-direction: column; align-items: center; }
    .header-icon { width: 72px; height: 72px; background: var(--steg-primary-light); color: var(--steg-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; margin-bottom: 1.5rem; }
    .page-title { font-size: 2rem; font-weight: 800; color: var(--steg-text); text-align: center; margin: 0 0 0.5rem; }
    .page-subtitle { font-size: 1rem; color: var(--steg-text-muted); text-align: center; margin: 0 0 2.5rem; line-height: 1.6; max-width: 550px; }
    
    .search-card { padding: 2.5rem; width: 100%; margin-bottom: 2rem; }
    .search-form { display: flex; flex-direction: column; gap: 1.5rem; }
    .form-group label { display: block; font-size: 0.9rem; font-weight: 600; color: var(--steg-text); margin-bottom: 0.5rem; }
    .form-group input { width: 100%; padding: 0.85rem 1rem; border: 2px solid var(--steg-border); border-radius: var(--steg-radius); font-size: 1.1rem; font-family: monospace; letter-spacing: 0.05em; text-align: center; outline: none; transition: border-color var(--steg-transition); text-transform: uppercase; }
    .form-group input:focus { border-color: var(--steg-primary); }
    .hint { display: block; font-size: 0.75rem; color: var(--steg-text-light); text-align: center; margin-top: 0.5rem; }
    .btn-primary { display: flex; align-items: center; justify-content: center; gap: 0.5rem; background: var(--steg-primary); color: white; padding: 1rem; border: none; border-radius: var(--steg-radius); font-size: 1rem; font-weight: 600; cursor: pointer; transition: background var(--steg-transition); }
    .btn-primary:hover:not(:disabled) { background: var(--steg-primary-dark); }
    .btn-primary:disabled { opacity: 0.7; cursor: not-allowed; }
    
    .result-card { width: 100%; padding: 2rem; display: flex; gap: 1.5rem; align-items: flex-start; animation: slideUp 0.3s ease-out; }
    .result-card.success { border-top: 4px solid var(--steg-success); }
    @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    
    .result-icon { width: 48px; height: 48px; background: var(--steg-success-bg); color: var(--steg-success); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; flex-shrink: 0; }
    .result-content h3 { font-size: 1.25rem; font-weight: 700; color: var(--steg-success); margin: 0 0 0.5rem; }
    .result-desc { font-size: 0.9rem; color: var(--steg-text); margin: 0 0 1.5rem; line-height: 1.5; }
    
    .cert-details { background: var(--steg-background); border: 1px solid var(--steg-border-light); border-radius: var(--steg-radius); padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem; }
    .detail-row { display: flex; justify-content: space-between; align-items: center; padding-bottom: 0.75rem; border-bottom: 1px dashed var(--steg-border-light); }
    .detail-row:last-child { padding-bottom: 0; border-bottom: none; }
    .dl { font-size: 0.8rem; color: var(--steg-text-muted); font-weight: 500; }
    .dv { font-size: 0.85rem; font-weight: 600; color: var(--steg-text); text-align: right; }
    
    @media (max-width: 640px) { .result-card { flex-direction: column; align-items: center; text-align: center; } .detail-row { flex-direction: column; align-items: center; gap: 0.25rem; } .dv { text-align: center; } }
  `],
})
export class CertificateVerificationComponent {
  code = '';
  readonly loading = signal(false);
  readonly result = signal(false);

  onVerify(): void {
    if (!this.code) return;
    this.loading.set(true);
    setTimeout(() => {
      this.loading.set(false);
      this.result.set(true);
    }, 1000);
  }
}
