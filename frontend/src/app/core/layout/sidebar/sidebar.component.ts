import { Component, ChangeDetectionStrategy, input, output, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavigationService } from '../../navigation/navigation.service';
import { AuthService } from '../../auth/auth.service';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside class="sidebar" [class.collapsed]="collapsed()" [class.mobile-open]="mobileOpen()">
      <!-- Brand -->
      <div class="sidebar-brand">
        <img src="assets/branding/steg-logo.png" alt="STEG" class="sidebar-logo" />
        @if (!collapsed()) {
          <div class="sidebar-brand-text">
            <span class="sidebar-title">STEG Internships</span>
            <span class="sidebar-subtitle">360</span>
          </div>
        }
      </div>

      <!-- Navigation -->
      <nav class="sidebar-nav" role="navigation" aria-label="Navigation principale">
        @for (item of nav.items(); track item.route) {
          <a
            class="sidebar-item"
            [routerLink]="item.route"
            routerLinkActive="active"
            [attr.aria-label]="item.label | transloco"
            (click)="onItemClick()"
          >
            <i [class]="item.icon" class="sidebar-item-icon"></i>
            @if (!collapsed()) {
              <span class="sidebar-item-label">{{ item.label | transloco }}</span>
            }
            @if (!collapsed() && item.badge) {
              <span class="sidebar-badge">{{ item.badge }}</span>
            }
          </a>
        }
      </nav>

      <!-- Footer -->
      <div class="sidebar-footer">
        @if (!collapsed()) {
          <div class="sidebar-user">
            <div class="sidebar-user-avatar">
              {{ auth.user()?.firstName?.charAt(0) }}{{ auth.user()?.lastName?.charAt(0) }}
            </div>
            <div class="sidebar-user-info">
              <span class="sidebar-user-name">{{ auth.user()?.firstName }} {{ auth.user()?.lastName }}</span>
              <span class="sidebar-user-role">{{ auth.user()?.role }}</span>
            </div>
          </div>
        }
        <button class="sidebar-item sidebar-logout" (click)="auth.logout()" aria-label="Déconnexion">
          <i class="pi pi-sign-out sidebar-item-icon"></i>
          @if (!collapsed()) {
            <span class="sidebar-item-label">{{ 'common.logout' | transloco }}</span>
          }
        </button>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
      width: var(--steg-sidebar-width);
      background: var(--steg-surface);
      border-right: 1px solid var(--steg-border-light);
      display: flex;
      flex-direction: column;
      z-index: 999;
      transition: width var(--steg-transition-slow);
      overflow: hidden;
    }

    .sidebar.collapsed {
      width: var(--steg-sidebar-collapsed);
    }

    /* Brand */
    .sidebar-brand {
      display: flex;
      align-items: center;
      padding: 1rem;
      gap: 0.75rem;
      border-bottom: 1px solid var(--steg-border-light);
      min-height: 65px;
    }

    .sidebar-logo {
      width: 36px;
      height: 36px;
      object-fit: contain;
      flex-shrink: 0;
    }

    .sidebar-brand-text {
      display: flex;
      flex-direction: column;
      white-space: nowrap;
    }

    .sidebar-title {
      font-size: 0.9rem;
      font-weight: 700;
      color: var(--steg-primary-dark);
      line-height: 1.2;
    }

    .sidebar-subtitle {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--steg-accent);
    }

    /* Navigation */
    .sidebar-nav {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 0.5rem;
    }

    .sidebar-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.6rem 0.75rem;
      border-radius: var(--steg-radius);
      color: var(--steg-text-muted);
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      transition: all var(--steg-transition);
      cursor: pointer;
      border: none;
      background: none;
      width: 100%;
      text-align: left;
      white-space: nowrap;
    }

    .sidebar-item:hover {
      background: var(--steg-primary-light);
      color: var(--steg-primary);
    }

    .sidebar-item.active {
      background: var(--steg-primary);
      color: white;
    }

    .sidebar-item.active .sidebar-item-icon {
      color: white;
    }

    .sidebar-item-icon {
      font-size: 1.1rem;
      width: 1.5rem;
      text-align: center;
      flex-shrink: 0;
    }

    .sidebar-item-label {
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .sidebar-badge {
      margin-left: auto;
      background: var(--steg-accent);
      color: white;
      font-size: 0.7rem;
      font-weight: 600;
      padding: 0.1rem 0.4rem;
      border-radius: 10px;
      min-width: 18px;
      text-align: center;
    }

    /* Footer */
    .sidebar-footer {
      border-top: 1px solid var(--steg-border-light);
      padding: 0.5rem;
    }

    .sidebar-user {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.5rem 0.75rem;
      margin-bottom: 0.25rem;
    }

    .sidebar-user-avatar {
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
      flex-shrink: 0;
    }

    .sidebar-user-info {
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .sidebar-user-name {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--steg-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .sidebar-user-role {
      font-size: 0.7rem;
      color: var(--steg-text-muted);
    }

    .sidebar-logout {
      color: var(--steg-danger) !important;
    }

    .sidebar-logout:hover {
      background: var(--steg-danger-bg) !important;
    }

    /* Mobile */
    @media (max-width: 1024px) {
      .sidebar {
        transform: translateX(-100%);
        box-shadow: none;
      }
      .sidebar.mobile-open {
        transform: translateX(0);
        box-shadow: var(--steg-shadow-lg);
        width: var(--steg-sidebar-width) !important;
      }
    }
  `],
})
export class SidebarComponent {
  readonly collapsed = input(false);
  readonly mobileOpen = input(false);
  readonly toggleCollapse = output<void>();
  readonly closeMobile = output<void>();

  readonly nav = inject(NavigationService);
  readonly auth = inject(AuthService);

  onItemClick(): void {
    if (window.innerWidth <= 1024) {
      this.closeMobile.emit();
    }
  }
}
