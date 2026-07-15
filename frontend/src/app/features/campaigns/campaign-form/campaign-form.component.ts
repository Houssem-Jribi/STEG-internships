import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-campaign-form',
  standalone: true,
  imports: [PageHeaderComponent, FormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Nouvelle campagne" description="Créez une nouvelle campagne de stage" />
      <div class="steg-card" style="max-width: 700px;">
        <form class="form-layout" (ngSubmit)="onSubmit()">
          <div class="form-section">
            <h3 class="form-section-title">Informations générales</h3>
            <div class="form-group">
              <label for="title">Titre de la campagne *</label>
              <input id="title" type="text" [(ngModel)]="form.title" name="title" required placeholder="Ex : Campagne PFE 2027" />
            </div>
            <div class="form-group">
              <label for="desc">Description</label>
              <textarea id="desc" [(ngModel)]="form.description" name="desc" rows="4" placeholder="Décrivez l'objectif de cette campagne..."></textarea>
            </div>
          </div>
          <div class="form-actions">
            <a routerLink="/app/campagnes" class="btn-secondary">Annuler</a>
            <button type="submit" class="btn-primary">
              <i class="pi pi-check"></i> Créer la campagne
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .form-layout { display: flex; flex-direction: column; gap: 1.5rem; }
    .form-section-title { font-size: 0.9rem; font-weight: 600; color: var(--steg-text); margin: 0 0 1rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--steg-border-light); }
    .form-group { margin-bottom: 1rem; }
    .form-group label { display: block; font-size: 0.8rem; font-weight: 600; color: var(--steg-text); margin-bottom: 0.35rem; }
    .form-group input, .form-group textarea, .form-group select {
      width: 100%; padding: 0.6rem 0.75rem; border: 1px solid var(--steg-border); border-radius: var(--steg-radius);
      font-size: 0.85rem; font-family: inherit; outline: none; transition: border-color var(--steg-transition);
    }
    .form-group input:focus, .form-group textarea:focus { border-color: var(--steg-primary); box-shadow: 0 0 0 2px rgba(0,96,160,0.1); }
    .form-actions { display: flex; justify-content: flex-end; gap: 0.5rem; padding-top: 1rem; border-top: 1px solid var(--steg-border-light); }
    .btn-primary { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.55rem 1rem; background: var(--steg-primary); color: white; border: none; border-radius: var(--steg-radius); font-size: 0.85rem; font-weight: 500; cursor: pointer; font-family: inherit; }
    .btn-primary:hover { background: var(--steg-primary-dark); }
    .btn-secondary { padding: 0.55rem 1rem; background: var(--steg-surface); color: var(--steg-text); border: 1px solid var(--steg-border); border-radius: var(--steg-radius); font-size: 0.85rem; text-decoration: none; font-family: inherit; cursor: pointer; }
  `],
})
export class CampaignFormComponent {
  form = { title: '', description: '' };
  onSubmit(): void { alert('Campagne créée avec succès (simulation)'); }
}
