import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-apply',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="apply-layout">
      <div class="apply-container">
        <a [routerLink]="['/catalogue', '1']" class="back-link"><i class="pi pi-arrow-left"></i> Retour au projet</a>
        <h1 class="apply-title">Soumettre votre candidature</h1>
        <p class="apply-subtitle">Projet : Développement d'un système de supervision SCADA</p>
        
        <div class="steg-card">
          <form class="apply-form">
            <div class="form-section">
              <h3>Informations personnelles</h3>
              <div class="form-grid">
                <div class="form-group"><label>Nom *</label><input type="text" required /></div>
                <div class="form-group"><label>Prénom *</label><input type="text" required /></div>
                <div class="form-group"><label>Numéro CIN ou Passeport *</label><input type="text" required /></div>
                <div class="form-group"><label>Téléphone *</label><input type="tel" required /></div>
                <div class="form-group full-width"><label>Adresse e-mail *</label><input type="email" required /></div>
              </div>
            </div>
            
            <div class="form-section">
              <h3>Formation</h3>
              <div class="form-grid">
                <div class="form-group"><label>Université / Établissement *</label><input type="text" required /></div>
                <div class="form-group"><label>Spécialité *</label><input type="text" required /></div>
                <div class="form-group"><label>Niveau d'études *</label>
                  <select required><option value="">-- Sélectionner --</option><option>Licence 3ème année</option><option>Master 2</option><option>Ingénieur 3ème année</option></select>
                </div>
              </div>
            </div>
            
            <div class="form-section">
              <h3>Documents requis</h3>
              <p style="font-size: 0.85rem; color: var(--steg-text-muted); margin-bottom: 1rem;">Formats acceptés : PDF uniquement. Taille max : 5 Mo par fichier.</p>
              
              <div class="doc-upload-grid">
                <div class="doc-upload">
                  <label>Curriculum Vitae (CV) *</label>
                  <div class="file-input-wrapper">
                    <input type="file" accept=".pdf" required />
                    <div class="file-dummy"><i class="pi pi-upload"></i> Choisir un fichier</div>
                  </div>
                </div>
                <div class="doc-upload">
                  <label>Lettre de motivation *</label>
                  <div class="file-input-wrapper">
                    <input type="file" accept=".pdf" required />
                    <div class="file-dummy"><i class="pi pi-upload"></i> Choisir un fichier</div>
                  </div>
                </div>
                <div class="doc-upload full-width">
                  <label>Attestation d'inscription *</label>
                  <div class="file-input-wrapper">
                    <input type="file" accept=".pdf" required />
                    <div class="file-dummy"><i class="pi pi-upload"></i> Choisir un fichier</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="form-footer">
              <label class="checkbox-label">
                <input type="checkbox" required />
                <span>Je certifie l'exactitude des informations fournies et j'accepte que mes données soient traitées dans le cadre de ma candidature à la STEG.</span>
              </label>
              <button type="button" class="btn-submit" (click)="onSubmit()">Soumettre ma candidature</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .apply-layout { padding: 3rem 1.5rem; background: var(--steg-background); min-height: calc(100vh - 68px); }
    .apply-container { max-width: 800px; margin: 0 auto; }
    .back-link { display: inline-flex; align-items: center; gap: 0.5rem; color: var(--steg-text-muted); text-decoration: none; font-size: 0.9rem; margin-bottom: 1rem; }
    .apply-title { font-size: 2rem; font-weight: 800; color: var(--steg-text); margin: 0 0 0.25rem; }
    .apply-subtitle { font-size: 1rem; color: var(--steg-primary); font-weight: 500; margin: 0 0 2rem; }
    
    .apply-form { display: flex; flex-direction: column; gap: 2.5rem; }
    .form-section h3 { font-size: 1.1rem; font-weight: 700; color: var(--steg-text); margin: 0 0 1.25rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--steg-border-light); }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
    .form-group.full-width { grid-column: 1 / -1; }
    .form-group label { display: block; font-size: 0.85rem; font-weight: 600; color: var(--steg-text); margin-bottom: 0.4rem; }
    .form-group input, .form-group select { width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--steg-border); border-radius: var(--steg-radius); font-size: 0.9rem; font-family: inherit; outline: none; transition: border-color var(--steg-transition); }
    .form-group input:focus, .form-group select:focus { border-color: var(--steg-primary); }
    
    .doc-upload-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    .doc-upload.full-width { grid-column: 1 / -1; }
    .doc-upload label { display: block; font-size: 0.85rem; font-weight: 600; color: var(--steg-text); margin-bottom: 0.4rem; }
    .file-input-wrapper { position: relative; overflow: hidden; display: block; }
    .file-input-wrapper input[type=file] { position: absolute; left: 0; top: 0; opacity: 0; width: 100%; height: 100%; cursor: pointer; }
    .file-dummy { padding: 1rem; border: 1px dashed var(--steg-primary); border-radius: var(--steg-radius); background: var(--steg-primary-light); color: var(--steg-primary-dark); text-align: center; font-size: 0.9rem; font-weight: 500; display: flex; align-items: center; justify-content: center; gap: 0.5rem; transition: background var(--steg-transition); }
    .file-input-wrapper:hover .file-dummy { background: #d0e4f5; }
    
    .form-footer { padding-top: 2rem; border-top: 1px solid var(--steg-border-light); display: flex; flex-direction: column; gap: 1.5rem; }
    .checkbox-label { display: flex; align-items: flex-start; gap: 0.75rem; font-size: 0.85rem; color: var(--steg-text-muted); line-height: 1.5; cursor: pointer; }
    .checkbox-label input { margin-top: 0.2rem; }
    .btn-submit { background: var(--steg-primary); color: white; padding: 1rem; border: none; border-radius: var(--steg-radius); font-size: 1rem; font-weight: 600; cursor: pointer; transition: background var(--steg-transition); font-family: inherit; width: 100%; }
    .btn-submit:hover { background: var(--steg-primary-dark); }
    
    @media (max-width: 640px) { .form-grid { grid-template-columns: 1fr; } .doc-upload-grid { grid-template-columns: 1fr; } }
  `],
})
export class ApplyComponent {
  onSubmit(): void { alert('Candidature soumise ! Un email de confirmation a été envoyé.'); }
}
