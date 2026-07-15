import { Component, ChangeDetectionStrategy, output, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-topbar',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.css'],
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
