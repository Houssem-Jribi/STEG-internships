import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-intern-profile', standalone: true,
  imports: [PageHeaderComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Profil stagiaire — Amira Khelifi" description="STG-2027-001 — Stage PFE en cours" />
      <div class="profile-grid">
        <div class="steg-card"><h3 class="ct">Informations personnelles</h3>
          <div class="dg"><div class="df"><span class="dl">Nom</span><span class="dv">Amira Khelifi</span></div><div class="df"><span class="dl">Email</span><span class="dv">stagiaire&#64;steg.tn</span></div><div class="df"><span class="dl">Téléphone</span><span class="dv">+216 20 000 003</span></div><div class="df"><span class="dl">Université</span><span class="dv">ENIT</span></div><div class="df"><span class="dl">Spécialité</span><span class="dv">Génie logiciel</span></div><div class="df"><span class="dl">Encadrant</span><span class="dv">M. Mohamed Trabelsi</span></div></div>
        </div>
        <div class="steg-card"><h3 class="ct">Stage actuel</h3>
          <div class="dg"><div class="df"><span class="dl">Projet</span><span class="dv">Portail RH interne</span></div><div class="df"><span class="dl">Unité</span><span class="dv">Dir. Centrale RH</span></div><div class="df"><span class="dl">Période</span><span class="dv">01 mars — 31 août 2027</span></div><div class="df"><span class="dl">Statut</span><span class="dv"><app-status-badge status="IN_PROGRESS" /></span></div></div>
          <div style="margin-top: 1rem;"><span class="dl">Progression</span><div class="progress-wrap"><div class="progress-bar" style="width: 65%"></div></div><span style="font-size: 0.8rem; color: var(--steg-text-muted);">65%</span></div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    .ct { font-size: 0.9rem; font-weight: 600; margin: 0 0 1rem; color: var(--steg-text); }
    .dg { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
    .df { display: flex; flex-direction: column; gap: 0.15rem; }
    .dl { font-size: 0.7rem; font-weight: 600; text-transform: uppercase; color: var(--steg-text-muted); }
    .dv { font-size: 0.85rem; color: var(--steg-text); }
    .progress-wrap { height: 8px; background: var(--steg-border-light); border-radius: 4px; overflow: hidden; margin: 0.4rem 0; }
    .progress-bar { height: 100%; background: var(--steg-primary); border-radius: 4px; }
    @media (max-width: 768px) { .profile-grid { grid-template-columns: 1fr; } .dg { grid-template-columns: 1fr; } }
  `],
})
export class InternProfileComponent { readonly id = input<string>(); }
