import { Component, ChangeDetectionStrategy, signal, inject, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { TopbarComponent } from '../topbar/topbar.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, TopbarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="layout" [class.sidebar-collapsed]="sidebarCollapsed()" [class.sidebar-mobile-open]="mobileOpen()">
      <app-sidebar
        [collapsed]="sidebarCollapsed()"
        [mobileOpen]="mobileOpen()"
        (toggleCollapse)="toggleSidebar()"
        (closeMobile)="mobileOpen.set(false)"
      />
      <div class="layout-main">
        <app-topbar
          (toggleSidebar)="onToggle()"
        />
        <main class="layout-content">
          <router-outlet />
        </main>
      </div>
      @if (mobileOpen()) {
        <div class="layout-overlay" (click)="mobileOpen.set(false)"></div>
      }
    </div>
  `,
  styles: [`
    .layout {
      display: flex;
      min-height: 100vh;
    }
    .layout-main {
      flex: 1;
      margin-left: var(--steg-sidebar-width);
      transition: margin-left var(--steg-transition-slow);
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .layout.sidebar-collapsed .layout-main {
      margin-left: var(--steg-sidebar-collapsed);
    }
    .layout-content {
      flex: 1;
      overflow-y: auto;
      background: var(--steg-background);
    }
    .layout-overlay {
      display: none;
    }

    @media (max-width: 1024px) {
      .layout-main {
        margin-left: 0 !important;
      }
      .layout-overlay {
        display: block;
        position: fixed;
        inset: 0;
        background: rgba(16, 42, 67, 0.4);
        z-index: 998;
        animation: fadeIn 200ms ease;
      }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `],
})
export class MainLayoutComponent {
  readonly sidebarCollapsed = signal(false);
  readonly mobileOpen = signal(false);
  private isMobile = false;

  constructor() {
    this.checkMobile();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.checkMobile();
  }

  toggleSidebar(): void {
    this.sidebarCollapsed.update((v) => !v);
  }

  onToggle(): void {
    if (this.isMobile) {
      this.mobileOpen.update((v) => !v);
    } else {
      this.toggleSidebar();
    }
  }

  private checkMobile(): void {
    this.isMobile = window.innerWidth <= 1024;
    if (this.isMobile) {
      this.sidebarCollapsed.set(false);
    }
  }
}
