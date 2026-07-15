import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="login-page">
      <div class="login-card">
        <!-- Brand -->
        <div class="login-brand">
          <img src="assets/branding/steg-logo.png" alt="STEG" class="login-logo" />
          <h1 class="login-title">STEG Internships 360</h1>
          <p class="login-subtitle">Plateforme de gestion centralisée des stages</p>
        </div>

        <!-- Form -->
        <form class="login-form" (ngSubmit)="onLogin()">
          @if (error()) {
            <div class="login-error">
              <i class="pi pi-exclamation-circle"></i>
              {{ error() }}
            </div>
          }

          <div class="form-field">
            <label for="email">Adresse e-mail</label>
            <div class="input-wrapper">
              <i class="pi pi-envelope input-icon"></i>
              <input
                id="email"
                type="email"
                [(ngModel)]="email"
                name="email"
                placeholder="nom@steg.tn"
                required
                [disabled]="loading()"
              />
            </div>
          </div>

          <div class="form-field">
            <label for="password">Mot de passe</label>
            <div class="input-wrapper">
              <i class="pi pi-lock input-icon"></i>
              <input
                id="password"
                [type]="showPassword() ? 'text' : 'password'"
                [(ngModel)]="password"
                name="password"
                placeholder="Votre mot de passe"
                required
                [disabled]="loading()"
              />
              <button
                type="button"
                class="password-toggle"
                (click)="showPassword.update(v => !v)"
                [attr.aria-label]="showPassword() ? 'Masquer' : 'Afficher'"
              >
                <i [class]="showPassword() ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
              </button>
            </div>
          </div>

          <button type="submit" class="login-btn" [disabled]="loading()">
            @if (loading()) {
              <i class="pi pi-spinner pi-spin"></i>
              Connexion en cours...
            } @else {
              <i class="pi pi-sign-in"></i>
              Se connecter
            }
          </button>
        </form>

        <a routerLink="/" class="back-link">
          <i class="pi pi-arrow-left"></i>
          Retour au portail public
        </a>

        <!-- Demo accounts -->
        <details class="demo-section">
          <summary class="demo-toggle">Comptes de démonstration</summary>
          <div class="demo-accounts">
            @for (account of demoAccounts; track account.email) {
              <button class="demo-account" (click)="fillDemo(account.email)">
                <div class="demo-role">{{ account.role }}</div>
                <div class="demo-email">{{ account.email }}</div>
              </button>
            }
            <p class="demo-hint">Mot de passe : <code>demo123</code></p>
          </div>
        </details>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--steg-background);
      padding: 1rem;
    }

    .login-card {
      background: var(--steg-surface);
      border: 1px solid var(--steg-border-light);
      border-radius: var(--steg-radius-xl);
      box-shadow: var(--steg-shadow-lg);
      padding: 2.5rem;
      width: 100%;
      max-width: 420px;
    }

    .login-brand {
      text-align: center;
      margin-bottom: 2rem;
    }

    .login-logo {
      width: 60px;
      height: 60px;
      object-fit: contain;
      margin-bottom: 0.75rem;
    }

    .login-title {
      font-size: 1.3rem;
      font-weight: 700;
      color: var(--steg-primary-dark);
      margin: 0;
    }

    .login-subtitle {
      font-size: 0.8rem;
      color: var(--steg-text-muted);
      margin-top: 0.25rem;
    }

    .login-form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .login-error {
      background: var(--steg-danger-bg);
      color: var(--steg-danger);
      padding: 0.75rem 1rem;
      border-radius: var(--steg-radius);
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .form-field label {
      display: block;
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--steg-text);
      margin-bottom: 0.4rem;
    }

    .input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }

    .input-icon {
      position: absolute;
      left: 0.75rem;
      color: var(--steg-text-light);
      font-size: 0.9rem;
      pointer-events: none;
    }

    .input-wrapper input {
      width: 100%;
      padding: 0.65rem 0.75rem 0.65rem 2.5rem;
      border: 1px solid var(--steg-border);
      border-radius: var(--steg-radius);
      font-size: 0.875rem;
      font-family: inherit;
      outline: none;
      transition: all var(--steg-transition);
      background: var(--steg-surface);
    }

    .input-wrapper input:focus {
      border-color: var(--steg-primary);
      box-shadow: 0 0 0 3px rgba(0, 96, 160, 0.1);
    }

    .password-toggle {
      position: absolute;
      right: 0.5rem;
      background: none;
      border: none;
      cursor: pointer;
      color: var(--steg-text-light);
      padding: 0.25rem;
    }

    .login-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.7rem;
      background: var(--steg-primary);
      color: white;
      border: none;
      border-radius: var(--steg-radius);
      font-size: 0.9rem;
      font-weight: 600;
      font-family: inherit;
      cursor: pointer;
      transition: background var(--steg-transition);
      margin-top: 0.5rem;
    }

    .login-btn:hover:not(:disabled) {
      background: var(--steg-primary-dark);
    }

    .login-btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .back-link {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      margin-top: 1.25rem;
      font-size: 0.8rem;
      color: var(--steg-text-muted);
      text-decoration: none;
      transition: color var(--steg-transition);
    }

    .back-link:hover {
      color: var(--steg-primary);
    }

    /* Demo section */
    .demo-section {
      margin-top: 1.5rem;
      border-top: 1px solid var(--steg-border-light);
      padding-top: 1rem;
    }

    .demo-toggle {
      font-size: 0.75rem;
      color: var(--steg-text-muted);
      cursor: pointer;
      text-align: center;
      list-style: none;
      font-weight: 500;
    }

    .demo-toggle::-webkit-details-marker { display: none; }

    .demo-accounts {
      margin-top: 0.75rem;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .demo-account {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.5rem 0.75rem;
      background: var(--steg-background);
      border: 1px solid var(--steg-border-light);
      border-radius: var(--steg-radius-sm);
      cursor: pointer;
      transition: all var(--steg-transition);
      font-family: inherit;
    }

    .demo-account:hover {
      border-color: var(--steg-primary);
      background: var(--steg-primary-light);
    }

    .demo-role {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--steg-text);
    }

    .demo-email {
      font-size: 0.75rem;
      color: var(--steg-text-muted);
      font-family: monospace;
    }

    .demo-hint {
      font-size: 0.7rem;
      color: var(--steg-text-light);
      text-align: center;
      margin-top: 0.4rem;
    }

    .demo-hint code {
      background: var(--steg-background);
      padding: 0.1rem 0.3rem;
      border-radius: 3px;
      font-size: 0.7rem;
    }
  `],
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  email = '';
  password = '';
  readonly loading = signal(false);
  readonly error = signal('');
  readonly showPassword = signal(false);

  readonly demoAccounts = [
    { role: 'Responsable RH', email: 'rh@steg.tn' },
    { role: 'Encadrant', email: 'encadrant@steg.tn' },
    { role: 'Stagiaire', email: 'stagiaire@steg.tn' },
    { role: 'Responsable unité', email: 'responsable@steg.tn' },
    { role: 'Administrateur', email: 'admin@steg.tn' },
  ];

  fillDemo(email: string): void {
    this.email = email;
    this.password = 'demo123';
  }

  onLogin(): void {
    if (!this.email || !this.password) {
      this.error.set('Veuillez remplir tous les champs.');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/app/tableau-de-bord']);
      },
      error: (err: Error) => {
        this.loading.set(false);
        this.error.set(err.message);
      },
    });
  }
}
