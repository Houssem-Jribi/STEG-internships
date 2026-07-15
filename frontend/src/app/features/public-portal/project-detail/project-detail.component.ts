import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="project-header">
      <div class="ph-inner">
        <a routerLink="/catalogue" class="back-link"><i class="pi pi-arrow-left"></i> Retour au catalogue</a>
        <div class="ph-meta">
          <span class="ph-type">Projet de Fin d'Études (PFE)</span>
          <span class="ph-ref">Réf: PRJ-2027-001</span>
        </div>
        <h1 class="ph-title">Développement d'un système de supervision SCADA</h1>
        <div class="ph-info">
          <span><i class="pi pi-building"></i> Dir. Distribution Électricité</span>
          <span><i class="pi pi-map-marker"></i> Tunis — Siège central</span>
          <span><i class="pi pi-calendar"></i> 01 Mars — 31 Août 2027</span>
        </div>
      </div>
    </div>
    
    <div class="project-content">
      <div class="main-content">
        <div class="content-section">
          <h2>Contexte du projet</h2>
          <p>La STEG gère un réseau de distribution électrique complexe nécessitant une supervision en temps réel continue. Ce projet s'inscrit dans le cadre de la modernisation de nos outils de contrôle commande (SCADA) pour améliorer la réactivité face aux incidents sur le réseau.</p>
        </div>
        
        <div class="content-section">
          <h2>Objectifs et Missions</h2>
          <ul>
            <li>Analyser l'architecture du réseau de distribution existante.</li>
            <li>Concevoir une interface utilisateur ergonomique pour la supervision.</li>
            <li>Développer le module d'acquisition de données en temps réel via le protocole IEC 61850.</li>
            <li>Réaliser des tests d'intégration et de validation en environnement simulé.</li>
          </ul>
        </div>
        
        <div class="content-section">
          <h2>Profil recherché</h2>
          <p>Étudiant(e) en dernière année de cycle ingénieur en Informatique Industrielle, Génie Logiciel ou Automatisme.</p>
          <div class="skills">
            <span class="skill">Angular</span>
            <span class="skill">Spring Boot</span>
            <span class="skill">SCADA</span>
            <span class="skill">Protocoles industriels</span>
          </div>
        </div>
      </div>
      
      <aside class="side-panel">
        <div class="apply-card">
          <div class="ac-stat">
            <span class="ac-label">Date limite de candidature</span>
            <span class="ac-value text-danger">28 février 2027</span>
          </div>
          <div class="ac-stat">
            <span class="ac-label">Postes disponibles</span>
            <span class="ac-value">2</span>
          </div>
          <a [routerLink]="['/postuler', '1']" class="btn-primary-large">Postuler maintenant</a>
          <p class="ac-hint">Préparez votre CV, lettre de motivation et attestation d'inscription au format PDF.</p>
        </div>
      </aside>
    </div>
  `,
  styles: [`
    .project-header { background: var(--steg-surface); border-bottom: 1px solid var(--steg-border-light); padding: 3rem 1.5rem; }
    .ph-inner { max-width: 1100px; margin: 0 auto; }
    .back-link { display: inline-flex; align-items: center; gap: 0.5rem; color: var(--steg-text-muted); text-decoration: none; font-size: 0.9rem; margin-bottom: 1.5rem; transition: color var(--steg-transition); }
    .back-link:hover { color: var(--steg-primary); }
    .ph-meta { display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem; }
    .ph-type { background: var(--steg-primary-light); color: var(--steg-primary-dark); font-size: 0.75rem; font-weight: 600; padding: 0.25rem 0.75rem; border-radius: 20px; }
    .ph-ref { font-family: monospace; font-size: 0.85rem; color: var(--steg-text-muted); background: var(--steg-background); padding: 0.2rem 0.5rem; border-radius: 4px; }
    .ph-title { font-size: 2rem; font-weight: 800; color: var(--steg-text); margin: 0 0 1rem; line-height: 1.2; }
    .ph-info { display: flex; gap: 1.5rem; font-size: 0.9rem; color: var(--steg-text-muted); flex-wrap: wrap; }
    .ph-info span { display: flex; align-items: center; gap: 0.4rem; }
    
    .project-content { max-width: 1100px; margin: 0 auto; padding: 3rem 1.5rem; display: grid; grid-template-columns: 1fr 340px; gap: 3rem; }
    .content-section { margin-bottom: 2.5rem; }
    .content-section h2 { font-size: 1.25rem; font-weight: 700; color: var(--steg-text); margin: 0 0 1rem; padding-bottom: 0.5rem; border-bottom: 2px solid var(--steg-primary-light); display: inline-block; }
    .content-section p, .content-section ul { font-size: 1rem; color: var(--steg-text); line-height: 1.7; margin: 0; }
    .content-section ul { padding-left: 1.5rem; }
    .content-section li { margin-bottom: 0.5rem; }
    .skills { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 1rem; }
    .skill { background: var(--steg-background); border: 1px solid var(--steg-border); padding: 0.35rem 0.75rem; border-radius: 20px; font-size: 0.85rem; color: var(--steg-text); }
    
    .apply-card { background: white; border: 1px solid var(--steg-border-light); border-radius: var(--steg-radius-xl); padding: 2rem; box-shadow: var(--steg-shadow-lg); position: sticky; top: 100px; }
    .ac-stat { margin-bottom: 1.25rem; }
    .ac-label { display: block; font-size: 0.8rem; font-weight: 600; text-transform: uppercase; color: var(--steg-text-muted); margin-bottom: 0.3rem; }
    .ac-value { font-size: 1.1rem; font-weight: 700; color: var(--steg-text); }
    .text-danger { color: var(--steg-danger); }
    .btn-primary-large { display: block; width: 100%; text-align: center; background: var(--steg-primary); color: white; padding: 1rem; border-radius: var(--steg-radius); text-decoration: none; font-size: 1rem; font-weight: 600; margin-top: 1rem; transition: background var(--steg-transition); }
    .btn-primary-large:hover { background: var(--steg-primary-dark); }
    .ac-hint { font-size: 0.75rem; color: var(--steg-text-muted); text-align: center; margin: 1rem 0 0; line-height: 1.5; }
    
    @media (max-width: 900px) { .project-content { grid-template-columns: 1fr; } .apply-card { position: static; } }
  `],
})
export class ProjectDetailComponent {}
