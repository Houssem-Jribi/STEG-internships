import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card.component';

@Component({
  selector: 'app-campaign-detail',
  standalone: true,
  imports: [PageHeaderComponent, StatusBadgeComponent, StatCardComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Campagne PFE 2027" description="Détails de la campagne de recrutement">
        <button class="btn-outline"><i class="pi pi-pencil"></i> Modifier</button>
      </app-page-header>

      <div class="detail-stats">
        <app-stat-card label="Projets" [value]="12" icon="pi pi-briefcase" iconColor="var(--steg-primary)" iconBg="var(--steg-primary-light)" />
        <app-stat-card label="Candidatures" [value]="45" icon="pi pi-inbox" iconColor="var(--steg-success)" iconBg="var(--steg-success-bg)" />
        <app-stat-card label="Postes" [value]="20" icon="pi pi-users" iconColor="var(--steg-warning)" iconBg="var(--steg-warning-bg)" />
      </div>

      <div class="steg-card">
        <div class="detail-grid">
          <div class="detail-field"><span class="df-label">Référence</span><span class="df-value"><code>CAMP-2027-002</code></span></div>
          <div class="detail-field"><span class="df-label">Statut</span><span class="df-value"><app-status-badge status="ACTIVE" /></span></div>
          <div class="detail-field"><span class="df-label">Créée le</span><span class="df-value">15 novembre 2026</span></div>
          <div class="detail-field"><span class="df-label">Dernière mise à jour</span><span class="df-value">10 janvier 2027</span></div>
        </div>
        <div style="margin-top: 1.5rem;">
          <h3 class="section-label">Description</h3>
          <p class="desc-text">Campagne de recrutement de stagiaires pour les projets de fin d'études au titre de l'année universitaire 2026-2027. Couvre l'ensemble des directions centrales et des districts.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .btn-outline {
      display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.5rem 0.9rem;
      border: 1px solid var(--steg-border); border-radius: var(--steg-radius); background: var(--steg-surface);
      color: var(--steg-text); font-size: 0.825rem; cursor: pointer; font-family: inherit; transition: all var(--steg-transition);
    }
    .btn-outline:hover { border-color: var(--steg-primary); color: var(--steg-primary); }
    .detail-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
    .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .detail-field { display: flex; flex-direction: column; gap: 0.2rem; }
    .df-label { font-size: 0.7rem; font-weight: 600; text-transform: uppercase; color: var(--steg-text-muted); letter-spacing: 0.04em; }
    .df-value { font-size: 0.9rem; color: var(--steg-text); }
    .section-label { font-size: 0.8rem; font-weight: 600; color: var(--steg-text-muted); text-transform: uppercase; margin: 0 0 0.5rem; }
    .desc-text { font-size: 0.875rem; color: var(--steg-text); line-height: 1.6; }
    @media (max-width: 768px) { .detail-stats { grid-template-columns: 1fr; } .detail-grid { grid-template-columns: 1fr; } }
  `],
})
export class CampaignDetailComponent {
  readonly id = input<string>();
}
