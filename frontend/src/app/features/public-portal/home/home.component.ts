import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Hero -->
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-content">
          <span class="hero-badge">Plateforme officielle STEG</span>
          <h1 class="hero-title">Construisez votre avenir au cœur du secteur énergétique tunisien</h1>
          <p class="hero-subtitle">
            Découvrez les opportunités de stage proposées par les différentes structures de la STEG
            et suivez votre candidature facilement.
          </p>
          <div class="hero-actions">
            <a routerLink="/catalogue" class="hero-btn primary">
              <i class="pi pi-search"></i>
              Explorer les opportunités
            </a>
            <a routerLink="/suivi" class="hero-btn secondary">
              <i class="pi pi-eye"></i>
              Suivre ma candidature
            </a>
          </div>
        </div>
        <div class="hero-stats">
          @for (stat of heroStats; track stat.label) {
            <div class="hero-stat">
              <span class="hero-stat-value">{{ stat.value }}</span>
              <span class="hero-stat-label">{{ stat.label }}</span>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Steps -->
    <section class="section steps-section">
      <div class="section-inner">
        <h2 class="section-title">Votre parcours de candidature</h2>
        <p class="section-subtitle">Un processus simple et transparent en 4 étapes</p>
        <div class="steps-grid">
          @for (step of steps; track step.num) {
            <div class="step-card">
              <div class="step-num">{{ step.num }}</div>
              <i [class]="step.icon + ' step-icon'"></i>
              <h3>{{ step.title }}</h3>
              <p>{{ step.desc }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Domains -->
    <section class="section domains-section">
      <div class="section-inner">
        <h2 class="section-title">Domaines de stage</h2>
        <p class="section-subtitle">Des opportunités dans de nombreux domaines d'expertise</p>
        <div class="domains-grid">
          @for (domain of domains; track domain.name) {
            <div class="domain-card">
              <i [class]="domain.icon + ' domain-icon'"></i>
              <span class="domain-name">{{ domain.name }}</span>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Advantages -->
    <section class="section advantages-section">
      <div class="section-inner">
        <h2 class="section-title">Pourquoi effectuer un stage à la STEG ?</h2>
        <div class="advantages-grid">
          @for (adv of advantages; track adv.title) {
            <div class="advantage-card">
              <i [class]="adv.icon + ' advantage-icon'"></i>
              <h3>{{ adv.title }}</h3>
              <p>{{ adv.desc }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section faq-section">
      <div class="section-inner">
        <h2 class="section-title">Questions fréquentes</h2>
        <div class="faq-list">
          @for (faq of faqs; track faq.q) {
            <details class="faq-item">
              <summary class="faq-question">{{ faq.q }}</summary>
              <p class="faq-answer">{{ faq.a }}</p>
            </details>
          }
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="cta-inner">
        <h2>Prêt à commencer votre stage ?</h2>
        <p>Consultez les projets disponibles et soumettez votre candidature dès aujourd'hui.</p>
        <a routerLink="/catalogue" class="hero-btn primary">
          Explorer les opportunités
        </a>
      </div>
    </section>
  `,
  styles: [`
    /* Hero */
    .hero {
      background: linear-gradient(135deg, #0060A0 0%, #004F86 100%);
      color: white;
      padding: 4rem 1.5rem 3rem;
    }
    .hero-inner {
      max-width: 1100px;
      margin: 0 auto;
    }
    .hero-badge {
      display: inline-block;
      background: rgba(255,255,255,0.15);
      padding: 0.3rem 0.75rem;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
      margin-bottom: 1rem;
      backdrop-filter: blur(4px);
    }
    .hero-title {
      font-size: 2.25rem;
      font-weight: 800;
      line-height: 1.2;
      max-width: 650px;
      margin: 0 0 1rem;
    }
    .hero-subtitle {
      font-size: 1rem;
      line-height: 1.6;
      opacity: 0.9;
      max-width: 550px;
      margin: 0 0 2rem;
    }
    .hero-actions {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }
    .hero-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.7rem 1.5rem;
      border-radius: var(--steg-radius);
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: none;
      transition: all var(--steg-transition);
    }
    .hero-btn.primary {
      background: white;
      color: var(--steg-primary-dark);
    }
    .hero-btn.primary:hover { background: #f0f4f8; }
    .hero-btn.secondary {
      background: rgba(255,255,255,0.15);
      color: white;
      border: 1px solid rgba(255,255,255,0.3);
    }
    .hero-btn.secondary:hover { background: rgba(255,255,255,0.25); }

    .hero-stats {
      display: flex;
      gap: 2rem;
      margin-top: 3rem;
      padding-top: 2rem;
      border-top: 1px solid rgba(255,255,255,0.15);
      flex-wrap: wrap;
    }
    .hero-stat-value {
      font-size: 2rem;
      font-weight: 800;
      display: block;
    }
    .hero-stat-label {
      font-size: 0.8rem;
      opacity: 0.75;
    }

    /* Section base */
    .section {
      padding: 4rem 1.5rem;
    }
    .section-inner {
      max-width: 1100px;
      margin: 0 auto;
    }
    .section-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--steg-text);
      text-align: center;
      margin: 0 0 0.4rem;
    }
    .section-subtitle {
      font-size: 0.9rem;
      color: var(--steg-text-muted);
      text-align: center;
      margin: 0 0 2.5rem;
    }

    /* Steps */
    .steps-section { background: var(--steg-surface); }
    .steps-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }
    .step-card {
      text-align: center;
      padding: 1.5rem 1rem;
      position: relative;
    }
    .step-num {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--steg-primary);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      font-weight: 700;
      margin: 0 auto 0.75rem;
    }
    .step-icon {
      font-size: 1.5rem;
      color: var(--steg-primary);
      margin-bottom: 0.75rem;
    }
    .step-card h3 {
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--steg-text);
      margin: 0 0 0.4rem;
    }
    .step-card p {
      font-size: 0.8rem;
      color: var(--steg-text-muted);
      line-height: 1.5;
    }

    /* Domains */
    .domains-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 1rem;
    }
    .domain-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 1.25rem;
      background: var(--steg-surface);
      border: 1px solid var(--steg-border-light);
      border-radius: var(--steg-radius-lg);
      transition: all var(--steg-transition);
      cursor: default;
    }
    .domain-card:hover {
      border-color: var(--steg-primary);
      box-shadow: var(--steg-shadow);
    }
    .domain-icon {
      font-size: 1.5rem;
      color: var(--steg-primary);
    }
    .domain-name {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--steg-text);
      text-align: center;
    }

    /* Advantages */
    .advantages-section { background: var(--steg-surface); }
    .advantages-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }
    .advantage-card {
      padding: 1.5rem;
      border: 1px solid var(--steg-border-light);
      border-radius: var(--steg-radius-lg);
    }
    .advantage-icon {
      font-size: 1.5rem;
      color: var(--steg-primary);
      margin-bottom: 0.75rem;
    }
    .advantage-card h3 {
      font-size: 0.95rem;
      font-weight: 600;
      margin: 0 0 0.4rem;
      color: var(--steg-text);
    }
    .advantage-card p {
      font-size: 0.825rem;
      color: var(--steg-text-muted);
      line-height: 1.5;
    }

    /* FAQ */
    .faq-list {
      max-width: 700px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .faq-item {
      background: var(--steg-surface);
      border: 1px solid var(--steg-border-light);
      border-radius: var(--steg-radius);
      overflow: hidden;
    }
    .faq-question {
      padding: 1rem 1.25rem;
      font-weight: 600;
      font-size: 0.9rem;
      color: var(--steg-text);
      cursor: pointer;
      list-style: none;
    }
    .faq-question::-webkit-details-marker { display: none; }
    .faq-answer {
      padding: 0 1.25rem 1rem;
      font-size: 0.85rem;
      color: var(--steg-text-muted);
      line-height: 1.6;
    }

    /* CTA */
    .cta-section {
      background: var(--steg-primary);
      color: white;
      padding: 3rem 1.5rem;
      text-align: center;
    }
    .cta-inner {
      max-width: 600px;
      margin: 0 auto;
    }
    .cta-inner h2 {
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0 0 0.5rem;
    }
    .cta-inner p {
      font-size: 0.9rem;
      opacity: 0.9;
      margin: 0 0 1.5rem;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .domains-grid { grid-template-columns: repeat(3, 1fr); }
    }
    @media (max-width: 768px) {
      .hero-title { font-size: 1.5rem; }
      .steps-grid { grid-template-columns: repeat(2, 1fr); }
      .domains-grid { grid-template-columns: repeat(2, 1fr); }
      .advantages-grid { grid-template-columns: 1fr; }
      .hero-stats { gap: 1rem; }
    }
    @media (max-width: 480px) {
      .steps-grid { grid-template-columns: 1fr; }
      .domains-grid { grid-template-columns: repeat(2, 1fr); }
    }
  `],
})
export class HomeComponent {
  heroStats = [
    { value: '120+', label: 'Projets de stage par an' },
    { value: '8', label: 'Districts couverts' },
    { value: '95%', label: 'Taux de satisfaction' },
    { value: '10', label: 'Domaines d\'expertise' },
  ];

  steps = [
    { num: '1', icon: 'pi pi-search', title: 'Explorez', desc: 'Parcourez les projets de stage disponibles dans votre domaine.' },
    { num: '2', icon: 'pi pi-file-edit', title: 'Postulez', desc: 'Soumettez votre candidature avec les documents requis.' },
    { num: '3', icon: 'pi pi-comments', title: 'Entretien', desc: 'Participez à un entretien avec l\'équipe d\'accueil.' },
    { num: '4', icon: 'pi pi-check-circle', title: 'Démarrez', desc: 'Intégrez votre structure d\'accueil et démarrez votre stage.' },
  ];

  domains = [
    { icon: 'pi pi-bolt', name: 'Génie électrique' },
    { icon: 'pi pi-desktop', name: 'Informatique' },
    { icon: 'pi pi-shield', name: 'Cybersécurité' },
    { icon: 'pi pi-cog', name: 'Génie industriel' },
    { icon: 'pi pi-wrench', name: 'Maintenance' },
    { icon: 'pi pi-sun', name: 'Énergies renouvelables' },
    { icon: 'pi pi-microchip-ai', name: 'Automatisme' },
    { icon: 'pi pi-users', name: 'Ressources humaines' },
    { icon: 'pi pi-chart-line', name: 'Finance' },
    { icon: 'pi pi-database', name: 'Data & IA' },
  ];

  advantages = [
    { icon: 'pi pi-building', title: 'Entreprise nationale de référence', desc: 'Intégrez l\'un des plus grands employeurs de Tunisie avec plus de 13 000 collaborateurs.' },
    { icon: 'pi pi-graduation-cap', title: 'Encadrement de qualité', desc: 'Bénéficiez d\'un encadrement par des ingénieurs et techniciens expérimentés.' },
    { icon: 'pi pi-map', title: 'Présence nationale', desc: 'Des opportunités dans tous les gouvernorats de la Tunisie.' },
  ];

  faqs = [
    { q: 'Qui peut postuler à un stage à la STEG ?', a: 'Tout étudiant inscrit dans un établissement d\'enseignement supérieur tunisien ou étranger peut postuler, selon les conditions définies par chaque projet de stage.' },
    { q: 'Quels sont les types de stage proposés ?', a: 'La STEG propose des stages d\'initiation, de perfectionnement, des projets de fin d\'études (PFE), des stages volontaires et des stages d\'été.' },
    { q: 'Comment suivre ma candidature ?', a: 'Après soumission, vous recevez une référence unique. Utilisez la page « Suivi de candidature » pour consulter l\'état de votre dossier en temps réel.' },
    { q: 'Les stages sont-ils rémunérés ?', a: 'La rémunération dépend du type et de la durée du stage. Les détails sont communiqués après acceptation de votre candidature.' },
  ];
}
