import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="public-layout">
      <!-- Header -->
      <header class="public-header">
        <div class="public-header-inner">
          <a routerLink="/" class="public-brand">
            <img src="assets/branding/steg-logo.png" alt="STEG" class="public-logo" />
            <div class="public-brand-text">
              <span class="public-brand-title">STEG Internships 360</span>
              <span class="public-brand-sub">Plateforme de gestion des stages</span>
            </div>
          </a>
          <nav class="public-nav hide-mobile" aria-label="Navigation publique">
            <a routerLink="/" class="public-nav-link">Accueil</a>
            <a routerLink="/catalogue" class="public-nav-link">Opportunités</a>
            <a routerLink="/suivi" class="public-nav-link">Suivi candidature</a>
            <a routerLink="/verification-attestation" class="public-nav-link">Vérification</a>
          </nav>
          <div class="public-actions">
            <a routerLink="/connexion" class="public-login-btn">
              <i class="pi pi-sign-in"></i>
              Connexion
            </a>
          </div>
        </div>
      </header>

      <!-- Content -->
      <main class="public-content">
        <router-outlet />
      </main>

      <!-- Footer -->
      <footer class="public-footer">
        <div class="public-footer-inner">
          <div class="footer-brand">
            <img src="assets/branding/steg-logo.png" alt="STEG" class="footer-logo" />
            <p class="footer-desc">Société Tunisienne de l'Électricité et du Gaz — Plateforme de gestion centralisée des stages.</p>
          </div>
          <div class="footer-links">
            <h4>Liens utiles</h4>
            <a routerLink="/catalogue">Opportunités de stage</a>
            <a routerLink="/suivi">Suivi de candidature</a>
            <a routerLink="/verification-attestation">Vérification d'attestation</a>
          </div>
          <div class="footer-links">
            <h4>Contact</h4>
            <p>38, Rue Kamel Ataturk — Tunis</p>
            <p>contact&#64;steg.com.tn</p>
            <p>+216 71 341 311</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2027 STEG — Tous droits réservés</p>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .public-layout {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    /* Header */
    .public-header {
      background: var(--steg-surface);
      border-bottom: 1px solid var(--steg-border-light);
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: var(--steg-shadow-sm);
    }

    .public-header-inner {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;
      height: 68px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .public-brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      text-decoration: none;
    }

    .public-logo {
      width: 40px;
      height: 40px;
      object-fit: contain;
    }

    .public-brand-text {
      display: flex;
      flex-direction: column;
    }

    .public-brand-title {
      font-size: 1rem;
      font-weight: 700;
      color: var(--steg-primary-dark);
    }

    .public-brand-sub {
      font-size: 0.7rem;
      color: var(--steg-text-muted);
    }

    .public-nav {
      display: flex;
      gap: 0.25rem;
    }

    .public-nav-link {
      padding: 0.5rem 0.75rem;
      color: var(--steg-text-muted);
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      border-radius: var(--steg-radius);
      transition: all var(--steg-transition);
    }

    .public-nav-link:hover {
      background: var(--steg-primary-light);
      color: var(--steg-primary);
    }

    .public-login-btn {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.5rem 1rem;
      background: var(--steg-primary);
      color: white;
      text-decoration: none;
      border-radius: var(--steg-radius);
      font-size: 0.85rem;
      font-weight: 500;
      transition: background var(--steg-transition);
    }

    .public-login-btn:hover {
      background: var(--steg-primary-dark);
    }

    /* Content */
    .public-content {
      flex: 1;
    }

    /* Footer */
    .public-footer {
      background: var(--steg-text);
      color: rgba(255, 255, 255, 0.8);
      padding-top: 3rem;
    }

    .public-footer-inner {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem 2rem;
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 2rem;
    }

    .footer-logo {
      width: 48px;
      height: 48px;
      object-fit: contain;
      margin-bottom: 0.75rem;
    }

    .footer-desc {
      font-size: 0.85rem;
      line-height: 1.6;
      max-width: 350px;
    }

    .footer-links h4 {
      color: white;
      font-size: 0.85rem;
      font-weight: 600;
      margin-bottom: 0.75rem;
    }

    .footer-links a,
    .footer-links p {
      display: block;
      font-size: 0.825rem;
      color: rgba(255, 255, 255, 0.65);
      text-decoration: none;
      margin-bottom: 0.4rem;
    }

    .footer-links a:hover {
      color: white;
    }

    .footer-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding: 1rem 1.5rem;
      text-align: center;
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.4);
    }

    @media (max-width: 768px) {
      .public-footer-inner {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class PublicLayoutComponent {}
