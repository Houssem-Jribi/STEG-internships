import { Component, ChangeDetectionStrategy } from '@angular/core'; import { FormsModule } from '@angular/forms'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
@Component({ selector: 'app-archive-search', standalone: true, imports: [PageHeaderComponent, FormsModule], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="steg-page"><app-page-header title="Archives" description="Recherchez dans les archives de stages" />
    <div class="steg-card"><div class="search-grid">
      <div class="fg"><label>Nom</label><input type="text" placeholder="Nom du stagiaire" /></div>
      <div class="fg"><label>Prénom</label><input type="text" placeholder="Prénom" /></div>
      <div class="fg"><label>Référence</label><input type="text" placeholder="STG-2027-..." /></div>
      <div class="fg"><label>Université</label><select><option value="">Toutes</option><option>ENIT</option><option>ESPRIT</option><option>ENIS</option><option>ISI</option><option>ISET Radès</option></select></div>
      <div class="fg"><label>Année</label><select><option value="">Toutes</option><option>2027</option><option>2026</option><option>2025</option></select></div>
      <div class="fg"><label>Domaine</label><select><option value="">Tous</option><option>Informatique</option><option>Génie électrique</option><option>Maintenance</option></select></div>
    </div><div class="search-actions"><button class="btn-primary"><i class="pi pi-search"></i> Rechercher</button><button class="btn-secondary">Réinitialiser</button></div>
    <p style="text-align: center; color: var(--steg-text-muted); padding: 2rem; font-size: 0.85rem;">Lancez une recherche pour afficher les résultats d'archives.</p></div></div>`,
  styles: [`.search-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1rem}.fg label{display:block;font-size:.8rem;font-weight:600;color:var(--steg-text);margin-bottom:.35rem}.fg input,.fg select{width:100%;padding:.6rem .75rem;border:1px solid var(--steg-border);border-radius:var(--steg-radius);font-size:.85rem;font-family:inherit;outline:none}.fg input:focus,.fg select:focus{border-color:var(--steg-primary)}.search-actions{display:flex;gap:.5rem;justify-content:flex-end;margin-bottom:1rem}.btn-primary{display:inline-flex;align-items:center;gap:.4rem;padding:.55rem 1rem;background:var(--steg-primary);color:#fff;border:none;border-radius:var(--steg-radius);font-size:.85rem;font-weight:500;cursor:pointer;font-family:inherit}.btn-secondary{padding:.55rem 1rem;background:var(--steg-surface);color:var(--steg-text);border:1px solid var(--steg-border);border-radius:var(--steg-radius);font-size:.85rem;cursor:pointer;font-family:inherit}@media(max-width:768px){.search-grid{grid-template-columns:1fr}}`],
})
export class ArchiveSearchComponent {}
