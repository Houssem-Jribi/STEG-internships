import { Component, ChangeDetectionStrategy, input, output, inject } from '@angular/core';
import { NavigationService } from '../../navigation/navigation.service';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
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
