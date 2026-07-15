import { Component, ChangeDetectionStrategy, output, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="topbar">
      <div class="topbar-left">
        <button class="topbar-toggle" (click)="toggleSidebar.emit()" aria-label="Toggle sidebar">
          <i class="pi pi-bars"></i>
        </button>
        <div class="topbar-breadcrumb hide-mobile">
          <span class="breadcrumb-text">{{ 'nav.dashboard' | transloco }}</span>
        </div>
      </div>

      <div class="topbar-right">
        <!-- Search -->
        <div class="topbar-search hide-mobile">
          <i class="pi pi-search topbar-search-icon"></i>
          <input
            type="text"
            class="topbar-search-input"
            [placeholder]="'common.search' | transloco"
            aria-label="Recherche globale"
          />
        </div>

        <!-- Language -->
        <div class="topbar-lang">
          <button
            class="topbar-icon-btn"
            (click)="cycleLang()"
            [attr.aria-label]="'Changer la langue'"
          >
            <span class="lang-label">{{ currentLang().toUpperCase() }}</span>
          </button>
        </div>

        <!-- Notifications -->
        <button class="topbar-icon-btn" aria-label="Notifications" (click)="router.navigate(['/app/notifications'])">
          <i class="pi pi-bell"></i>
          <span class="topbar-badge">3</span>
        </button>

        <!-- Profile -->
        <div class="topbar-profile" (click)="showMenu.update(v => !v)">
          <div class="topbar-avatar">
            {{ auth.user()?.firstName?.charAt(0) }}{{ auth.user()?.lastName?.charAt(0) }}
          </div>
          <span class="topbar-username hide-mobile">
            {{ auth.user()?.firstName }} {{ auth.user()?.lastName }}
          </span>
          <i class="pi pi-chevron-down hide-mobile" style="font-size: 0.7rem; color: var(--steg-text-muted);"></i>

          @if (showMenu()) {
            <div class="topbar-menu">
              <button class="topbar-menu-item" (click)="auth.logout()">
                <i class="pi pi-sign-out"></i>
                {{ 'common.logout' | transloco }}
              </button>
            </div>
          }
        </div>
      </div>
    </header>
  `,
  styles: [`
    .topbar {
      height: var(--steg-topbar-height);
      background: var(--steg-surface);
      border-bottom: 1px solid var(--steg-border-light);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 1.25rem;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .topbar-left {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .topbar-toggle {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--steg-text-muted);
      font-size: 1.1rem;
      padding: 0.4rem;
      border-radius: var(--steg-radius-sm);
      transition: all var(--steg-transition);
    }

    .topbar-toggle:hover {
      background: var(--steg-primary-light);
      color: var(--steg-primary);
    }

    .breadcrumb-text {
      font-size: 0.85rem;
      color: var(--steg-text-muted);
    }

    .topbar-right {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .topbar-search {
      position: relative;
    }

    .topbar-search-icon {
      position: absolute;
      left: 0.75rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--steg-text-light);
      font-size: 0.85rem;
    }

    .topbar-search-input {
      padding: 0.45rem 0.75rem 0.45rem 2.25rem;
      border: 1px solid var(--steg-border);
      border-radius: var(--steg-radius);
      font-size: 0.85rem;
      background: var(--steg-background);
      width: 240px;
      outline: none;
      transition: all var(--steg-transition);
      font-family: inherit;
    }

    .topbar-search-input:focus {
      border-color: var(--steg-primary);
      box-shadow: 0 0 0 2px rgba(0, 96, 160, 0.12);
      width: 300px;
    }

    .topbar-icon-btn {
      position: relative;
      background: none;
      border: none;
      cursor: pointer;
      color: var(--steg-text-muted);
      font-size: 1.05rem;
      padding: 0.5rem;
      border-radius: var(--steg-radius-sm);
      transition: all var(--steg-transition);
    }

    .topbar-icon-btn:hover {
      background: var(--steg-primary-light);
      color: var(--steg-primary);
    }

    .lang-label {
      font-size: 0.75rem;
      font-weight: 700;
    }

    .topbar-badge {
      position: absolute;
      top: 2px;
      right: 2px;
      background: var(--steg-accent);
      color: white;
      font-size: 0.6rem;
      font-weight: 700;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .topbar-profile {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      padding: 0.3rem 0.5rem;
      border-radius: var(--steg-radius);
      transition: all var(--steg-transition);
      position: relative;
    }

    .topbar-profile:hover {
      background: var(--steg-surface-hover);
    }

    .topbar-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--steg-primary);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.7rem;
      font-weight: 600;
    }

    .topbar-username {
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--steg-text);
    }

    .topbar-menu {
      position: absolute;
      top: 100%;
      right: 0;
      margin-top: 0.25rem;
      background: var(--steg-surface);
      border: 1px solid var(--steg-border-light);
      border-radius: var(--steg-radius);
      box-shadow: var(--steg-shadow-md);
      min-width: 160px;
      padding: 0.25rem;
      z-index: 200;
    }

    .topbar-menu-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 0.75rem;
      border: none;
      background: none;
      width: 100%;
      text-align: left;
      font-size: 0.85rem;
      color: var(--steg-text);
      border-radius: var(--steg-radius-sm);
      cursor: pointer;
      font-family: inherit;
      transition: background var(--steg-transition);
    }

    .topbar-menu-item:hover {
      background: var(--steg-surface-hover);
    }
  `],
})
export class TopbarComponent {
  readonly toggleSidebar = output<void>();
  readonly showMenu = signal(false);
  readonly auth = inject(AuthService);
  readonly router = inject(Router);
  private readonly transloco = inject(TranslocoService);

  readonly currentLang = signal('fr');

  private readonly langs = ['fr', 'en', 'ar'];

  cycleLang(): void {
    const idx = this.langs.indexOf(this.currentLang());
    const next = this.langs[(idx + 1) % this.langs.length];
    this.currentLang.set(next);
    this.transloco.setActiveLang(next);
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = next;
  }
}
