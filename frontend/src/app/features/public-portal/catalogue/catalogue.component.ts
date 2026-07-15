import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-header">
      <div class="page-header-inner">
        <h1>Opportunités de stage</h1>
        <p>Découvrez nos projets de stage disponibles et trouvez celui qui correspond à votre profil.</p>
        <div class="search-bar">
          <i class="pi pi-search search-icon"></i>
          <input type="text" placeholder="Rechercher par mot-clé, domaine, unité..." />
          <button class="search-btn">Rechercher</button>
        </div>
      </div>
    </div>
    
    <div class="catalogue-content">
      <aside class="filters">
        <h3>Filtres</h3>
        <div class="filter-group">
          <h4>Type de stage</h4>
          <label><input type="checkbox" checked /> Projet de Fin d'Études (PFE)</label>
          <label><input type="checkbox" checked /> Stage d'initiation</label>
          <label><input type="checkbox" checked /> Stage de perfectionnement</label>
          <label><input type="checkbox" /> Stage d'été</label>
        </div>
        <div class="filter-group">
          <h4>Domaine</h4>
          <label><input type="checkbox" checked /> Informatique</label>
          <label><input type="checkbox" /> Génie électrique</label>
          <label><input type="checkbox" /> Maintenance</label>
          <label><input type="checkbox" /> Ressources humaines</label>
        </div>
      </aside>
      <main class="projects-grid">
        @for (p of projects; track p.id) {
          <div class="project-card">
            <div class="pc-header">
              <span class="pc-type">{{ p.type }}</span>
              <span class="pc-deadline">Clôture : {{ p.deadline }}</span>
            </div>
            <h2 class="pc-title">{{ p.title }}</h2>
            <div class="pc-meta">
              <span><i class="pi pi-map-marker"></i> {{ p.location }}</span>
              <span><i class="pi pi-building"></i> {{ p.unit }}</span>
            </div>
            <p class="pc-desc">{{ p.desc }}</p>
            <div class="pc-footer">
              <div class="pc-tags">
                @for (t of p.tags; track t) { <span class="tag">{{ t }}</span> }
              </div>
              <a [routerLink]="['/catalogue', p.id]" class="btn-primary">Voir détails</a>
            </div>
          </div>
        }
      </main>
    </div>
  `,
  styles: [`
    .page-header { background: linear-gradient(135deg, #0060A0 0%, #004F86 100%); color: white; padding: 4rem 1.5rem; text-align: center; }
    .page-header-inner { max-width: 800px; margin: 0 auto; }
    .page-header h1 { font-size: 2.25rem; font-weight: 800; margin: 0 0 1rem; }
    .page-header p { font-size: 1.1rem; opacity: 0.9; margin: 0 0 2rem; }
    .search-bar { display: flex; max-width: 600px; margin: 0 auto; background: white; border-radius: var(--steg-radius-lg); padding: 0.4rem; box-shadow: 0 4px 20px rgba(0,0,0,0.1); position: relative; }
    .search-icon { position: absolute; left: 1.25rem; top: 50%; transform: translateY(-50%); color: var(--steg-text-light); }
    .search-bar input { flex: 1; border: none; padding: 0.75rem 1rem 0.75rem 2.5rem; font-size: 1rem; outline: none; border-radius: var(--steg-radius-lg); font-family: inherit; }
    .search-btn { background: var(--steg-primary); color: white; border: none; padding: 0 1.5rem; border-radius: var(--steg-radius); font-weight: 600; cursor: pointer; transition: background var(--steg-transition); }
    .search-btn:hover { background: var(--steg-primary-dark); }
    
    .catalogue-content { max-width: 1280px; margin: 0 auto; padding: 3rem 1.5rem; display: grid; grid-template-columns: 280px 1fr; gap: 2rem; }
    .filters { background: var(--steg-surface); border: 1px solid var(--steg-border-light); border-radius: var(--steg-radius-lg); padding: 1.5rem; align-self: start; }
    .filters h3 { font-size: 1.1rem; font-weight: 700; margin: 0 0 1.5rem; border-bottom: 1px solid var(--steg-border-light); padding-bottom: 0.75rem; }
    .filter-group { margin-bottom: 1.5rem; }
    .filter-group h4 { font-size: 0.85rem; font-weight: 600; text-transform: uppercase; color: var(--steg-text-muted); margin: 0 0 0.75rem; }
    .filter-group label { display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; color: var(--steg-text); margin-bottom: 0.5rem; cursor: pointer; }
    
    .projects-grid { display: flex; flex-direction: column; gap: 1.5rem; }
    .project-card { background: var(--steg-surface); border: 1px solid var(--steg-border-light); border-radius: var(--steg-radius-lg); padding: 1.5rem; transition: all var(--steg-transition); }
    .project-card:hover { border-color: var(--steg-primary); box-shadow: var(--steg-shadow-sm); }
    .pc-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; }
    .pc-type { background: var(--steg-primary-light); color: var(--steg-primary-dark); font-size: 0.75rem; font-weight: 600; padding: 0.25rem 0.75rem; border-radius: 20px; }
    .pc-deadline { font-size: 0.8rem; color: var(--steg-danger); font-weight: 500; }
    .pc-title { font-size: 1.25rem; font-weight: 700; color: var(--steg-text); margin: 0 0 0.5rem; }
    .pc-meta { display: flex; gap: 1.5rem; font-size: 0.85rem; color: var(--steg-text-muted); margin-bottom: 1rem; }
    .pc-meta i { margin-right: 0.25rem; color: var(--steg-text-light); }
    .pc-desc { font-size: 0.9rem; color: var(--steg-text); line-height: 1.6; margin: 0 0 1.5rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .pc-footer { display: flex; justify-content: space-between; align-items: center; }
    .pc-tags { display: flex; gap: 0.5rem; }
    .tag { font-size: 0.75rem; color: var(--steg-text-muted); background: var(--steg-background); padding: 0.2rem 0.5rem; border-radius: 4px; border: 1px solid var(--steg-border); }
    .btn-primary { background: var(--steg-primary); color: white; padding: 0.6rem 1.25rem; border-radius: var(--steg-radius); text-decoration: none; font-size: 0.85rem; font-weight: 600; transition: background var(--steg-transition); }
    .btn-primary:hover { background: var(--steg-primary-dark); }
    
    @media (max-width: 900px) { .catalogue-content { grid-template-columns: 1fr; } }
  `],
})
export class CatalogueComponent {
  projects = [
    { id: '1', type: 'Projet de Fin d\'Études (PFE)', title: 'Développement d\'un système de supervision SCADA', location: 'Tunis — Siège', unit: 'Dir. Distribution Électricité', desc: 'Concevoir et développer un système de supervision SCADA pour le suivi en temps réel du réseau de distribution électrique national.', deadline: '28 fév. 2027', tags: ['Informatique', 'SCADA', 'Angular'] },
    { id: '2', type: 'Stage de perfectionnement', title: 'Audit de sécurité réseau et implémentation de solutions', location: 'Tunis', unit: 'Dir. Systèmes d\'Information', desc: 'Réaliser un audit complet de la sécurité du réseau interne et proposer des recommandations d\'amélioration.', deadline: '15 mars 2027', tags: ['Cybersécurité', 'Réseau'] },
    { id: '3', type: 'Projet de Fin d\'Études (PFE)', title: 'Mise en place d\'un portail RH interne', location: 'Sfax', unit: 'Dir. Centrale RH', desc: 'Développement d\'une plateforme web pour la gestion des demandes RH des collaborateurs de la STEG.', deadline: '10 mars 2027', tags: ['Informatique', 'Développement Web'] },
  ];
}
