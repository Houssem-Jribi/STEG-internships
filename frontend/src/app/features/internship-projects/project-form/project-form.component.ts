import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [PageHeaderComponent, FormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Nouveau projet de stage" description="Créez et publiez un nouveau projet de stage" />
      <div class="steg-card" style="max-width: 800px;">
        <form class="form-layout" (ngSubmit)="onSubmit()">
          <div class="form-section"><h3>Informations générales</h3>
            <div class="form-row">
              <div class="form-group"><label>Titre *</label><input type="text" [(ngModel)]="f.title" name="title" required placeholder="Titre du projet" /></div>
              <div class="form-group"><label>Campagne</label><select [(ngModel)]="f.campaign" name="campaign"><option value="">-- Sélectionner --</option><option value="CAMP-2027-001">Campagne Été 2027</option><option value="CAMP-2027-002">Campagne PFE 2027</option></select></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Type de stage *</label><select [(ngModel)]="f.type" name="type" required><option value="">-- Sélectionner --</option><option value="PFE">PFE</option><option value="INITIATION">Initiation</option><option value="IMPROVEMENT">Perfectionnement</option><option value="SUMMER">Été</option></select></div>
              <div class="form-group"><label>Domaine *</label><select [(ngModel)]="f.domain" name="domain" required><option value="">-- Sélectionner --</option><option value="info">Informatique</option><option value="elec">Génie électrique</option><option value="maint">Maintenance</option></select></div>
            </div>
          </div>
          <div class="form-section"><h3>Structure d'accueil</h3>
            <div class="form-row">
              <div class="form-group"><label>Unité organisationnelle *</label><select [(ngModel)]="f.unit" name="unit" required><option value="">-- Sélectionner --</option><option>Dir. Centrale RH</option><option>District Tunis</option><option>District Sfax</option></select></div>
              <div class="form-group"><label>Lieu</label><input type="text" [(ngModel)]="f.location" name="location" placeholder="Adresse ou site" /></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Nombre de postes *</label><input type="number" [(ngModel)]="f.positions" name="positions" min="1" required /></div>
              <div class="form-group"><label>Encadrant</label><input type="text" [(ngModel)]="f.supervisor" name="supervisor" placeholder="Nom de l'encadrant" /></div>
            </div>
          </div>
          <div class="form-section"><h3>Description</h3>
            <div class="form-group"><label>Objectifs</label><textarea [(ngModel)]="f.objectives" name="objectives" rows="3" placeholder="Objectifs du stage..."></textarea></div>
            <div class="form-group"><label>Missions</label><textarea [(ngModel)]="f.missions" name="missions" rows="3" placeholder="Missions principales..."></textarea></div>
            <div class="form-group"><label>Compétences requises</label><textarea [(ngModel)]="f.skills" name="skills" rows="2" placeholder="Ex : Java, Angular, SQL..."></textarea></div>
          </div>
          <div class="form-section"><h3>Dates</h3>
            <div class="form-row">
              <div class="form-group"><label>Date début *</label><input type="date" [(ngModel)]="f.startDate" name="startDate" required /></div>
              <div class="form-group"><label>Date fin *</label><input type="date" [(ngModel)]="f.endDate" name="endDate" required /></div>
              <div class="form-group"><label>Date limite candidature *</label><input type="date" [(ngModel)]="f.deadline" name="deadline" required /></div>
            </div>
          </div>
          <div class="form-actions">
            <a routerLink="/app/projets-stage" class="btn-secondary">Annuler</a>
            <button type="button" class="btn-secondary">Enregistrer brouillon</button>
            <button type="submit" class="btn-primary"><i class="pi pi-check"></i> Créer le projet</button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .form-layout { display: flex; flex-direction: column; gap: 1.5rem; }
    .form-section h3 { font-size: 0.9rem; font-weight: 600; color: var(--steg-text); margin: 0 0 1rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--steg-border-light); }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-group { margin-bottom: 0.75rem; }
    .form-group label { display: block; font-size: 0.8rem; font-weight: 600; color: var(--steg-text); margin-bottom: 0.35rem; }
    .form-group input, .form-group textarea, .form-group select { width: 100%; padding: 0.6rem 0.75rem; border: 1px solid var(--steg-border); border-radius: var(--steg-radius); font-size: 0.85rem; font-family: inherit; outline: none; }
    .form-group input:focus, .form-group textarea:focus, .form-group select:focus { border-color: var(--steg-primary); box-shadow: 0 0 0 2px rgba(0,96,160,0.1); }
    .form-actions { display: flex; justify-content: flex-end; gap: 0.5rem; padding-top: 1rem; border-top: 1px solid var(--steg-border-light); }
    .btn-primary { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.55rem 1rem; background: var(--steg-primary); color: white; border: none; border-radius: var(--steg-radius); font-size: 0.85rem; font-weight: 500; cursor: pointer; font-family: inherit; }
    .btn-secondary { padding: 0.55rem 1rem; background: var(--steg-surface); color: var(--steg-text); border: 1px solid var(--steg-border); border-radius: var(--steg-radius); font-size: 0.85rem; text-decoration: none; font-family: inherit; cursor: pointer; }
    @media (max-width: 768px) { .form-row { grid-template-columns: 1fr; } }
  `],
})
export class ProjectFormComponent {
  f = { title: '', campaign: '', type: '', domain: '', unit: '', location: '', positions: 1, supervisor: '', objectives: '', missions: '', skills: '', startDate: '', endDate: '', deadline: '' };
  onSubmit(): void { alert('Projet créé avec succès (simulation)'); }
}
