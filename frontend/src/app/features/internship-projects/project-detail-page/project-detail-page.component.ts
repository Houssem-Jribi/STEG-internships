import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card.component';

@Component({
  selector: 'app-project-detail-page',
  standalone: true,
  imports: [PageHeaderComponent, StatusBadgeComponent, StatCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steg-page">
      <app-page-header title="Développement d'un système de supervision SCADA" description="Projet de fin d'études — Dir. Distribution Électricité">
        <button class="btn-outline"><i class="pi pi-pencil"></i> Modifier</button>
      </app-page-header>
      <div class="detail-stats">
        <app-stat-card label="Postes" [value]="2" icon="pi pi-users" iconColor="var(--steg-primary)" iconBg="var(--steg-primary-light)" />
        <app-stat-card label="Candidatures" [value]="8" icon="pi pi-inbox" iconColor="var(--steg-success)" iconBg="var(--steg-success-bg)" />
        <app-stat-card label="Jours restants" [value]="44" icon="pi pi-calendar" iconColor="var(--steg-warning)" iconBg="var(--steg-warning-bg)" />
      </div>

      <!-- Tabs -->
      <div class="tabs">
        @for (tab of tabs; track tab.key) {
          <button class="tab" [class.active]="activeTab() === tab.key" (click)="activeTab.set(tab.key)">{{ tab.label }}</button>
        }
      </div>

      <div class="steg-card">
        @if (activeTab() === 'overview') {
          <div class="detail-grid">
            <div class="detail-field"><span class="df-label">Référence</span><span class="df-value"><code>PRJ-2027-001</code></span></div>
            <div class="detail-field"><span class="df-label">Type</span><span class="df-value">PFE</span></div>
            <div class="detail-field"><span class="df-label">Domaine</span><span class="df-value">Génie électrique</span></div>
            <div class="detail-field"><span class="df-label">Statut</span><span class="df-value"><app-status-badge status="PUBLISHED" /></span></div>
            <div class="detail-field"><span class="df-label">Unité</span><span class="df-value">Dir. Distribution Électricité</span></div>
            <div class="detail-field"><span class="df-label">Lieu</span><span class="df-value">Tunis — Siège central</span></div>
            <div class="detail-field"><span class="df-label">Période</span><span class="df-value">01 mars — 31 août 2027</span></div>
            <div class="detail-field"><span class="df-label">Encadrant</span><span class="df-value">M. Mohamed Trabelsi</span></div>
          </div>
          <div style="margin-top: 1.5rem;"><h4 class="section-lbl">Objectifs</h4><p class="text-content">Concevoir et développer un système de supervision SCADA pour le suivi en temps réel du réseau de distribution électrique.</p></div>
          <div style="margin-top: 1rem;"><h4 class="section-lbl">Missions</h4><ul class="mission-list"><li>Analyse de l'architecture réseau existante</li><li>Conception de l'interface de supervision</li><li>Développement du module d'acquisition de données</li><li>Tests et mise en service</li></ul></div>
          <div style="margin-top: 1rem;"><h4 class="section-lbl">Compétences requises</h4><div class="skill-tags">@for (s of skills; track s) {<span class="skill-tag">{{ s }}</span>}</div></div>
        }
        @if (activeTab() === 'applications') {
          <p style="color: var(--steg-text-muted); padding: 2rem; text-align: center;">8 candidatures reçues — Consultez le module Candidatures pour les détails.</p>
        }
        @if (activeTab() === 'capacity') {
          <p style="color: var(--steg-text-muted); padding: 2rem; text-align: center;">Capacité : 2 postes — 0 affecté — 2 disponibles</p>
        }
      </div>
    </div>
  `,
  styles: [`
    .btn-outline { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.5rem 0.9rem; border: 1px solid var(--steg-border); border-radius: var(--steg-radius); background: var(--steg-surface); color: var(--steg-text); font-size: 0.825rem; cursor: pointer; font-family: inherit; }
    .detail-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
    .tabs { display: flex; gap: 0; border-bottom: 2px solid var(--steg-border-light); margin-bottom: 1.5rem; }
    .tab { padding: 0.6rem 1rem; border: none; background: none; font-size: 0.85rem; font-weight: 500; color: var(--steg-text-muted); cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -2px; font-family: inherit; transition: all var(--steg-transition); }
    .tab.active { color: var(--steg-primary); border-bottom-color: var(--steg-primary); }
    .tab:hover:not(.active) { color: var(--steg-text); }
    .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .detail-field { display: flex; flex-direction: column; gap: 0.2rem; }
    .df-label { font-size: 0.7rem; font-weight: 600; text-transform: uppercase; color: var(--steg-text-muted); letter-spacing: 0.04em; }
    .df-value { font-size: 0.9rem; color: var(--steg-text); }
    .section-lbl { font-size: 0.8rem; font-weight: 600; color: var(--steg-text-muted); text-transform: uppercase; margin: 0 0 0.5rem; }
    .text-content { font-size: 0.875rem; color: var(--steg-text); line-height: 1.6; }
    .mission-list { padding-left: 1.25rem; }
    .mission-list li { font-size: 0.85rem; color: var(--steg-text); margin-bottom: 0.3rem; }
    .skill-tags { display: flex; flex-wrap: wrap; gap: 0.35rem; }
    .skill-tag { padding: 0.25rem 0.6rem; background: var(--steg-primary-light); color: var(--steg-primary-dark); border-radius: 20px; font-size: 0.75rem; font-weight: 500; }
    @media (max-width: 768px) { .detail-stats { grid-template-columns: 1fr; } .detail-grid { grid-template-columns: 1fr; } }
  `],
})
export class ProjectDetailPageComponent {
  readonly id = input<string>();
  readonly activeTab = signal('overview');
  tabs = [{ key: 'overview', label: 'Vue d\'ensemble' }, { key: 'applications', label: 'Candidatures' }, { key: 'capacity', label: 'Capacité' }];
  skills = ['SCADA', 'Automatisme', 'IEC 61850', 'Python', 'Base de données temps réel'];
}
