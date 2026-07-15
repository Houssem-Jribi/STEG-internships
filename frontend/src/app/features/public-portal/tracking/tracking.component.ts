import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

@Component({
  selector: 'app-tracking',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tracking.component.html',
  styleUrls: ['./tracking.component.css'],
})
export class TrackingComponent {
  ref = '';
  email = '';
  readonly loading = signal(false);
  readonly result = signal(false);

  onSearch(): void {
    if (!this.ref || !this.email) return;
    this.loading.set(true);
    setTimeout(() => {
      this.loading.set(false);
      this.result.set(true);
    }, 800);
  }
}
