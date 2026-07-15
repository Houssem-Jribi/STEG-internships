import { Component, ChangeDetectionStrategy, signal, HostListener } from '@angular/core';

@Component({
  selector: 'app-main-layout',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css'],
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
