import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="skeleton-wrap">
      @for (i of rows(); track i) {
        <div class="skeleton-row">
          @if (avatar()) {
            <div class="skeleton skeleton-circle"></div>
          }
          <div class="skeleton-lines">
            <div class="skeleton skeleton-line" style="width: 70%"></div>
            <div class="skeleton skeleton-line" style="width: 40%"></div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .skeleton-wrap {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding: 1rem 0;
    }
    .skeleton-row {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .skeleton {
      background: linear-gradient(90deg, var(--steg-border-light) 25%, #f0f0f0 50%, var(--steg-border-light) 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: var(--steg-radius-sm);
    }
    .skeleton-circle {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      flex-shrink: 0;
    }
    .skeleton-lines {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }
    .skeleton-line {
      height: 12px;
    }
    @keyframes shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `],
})
export class LoadingSkeletonComponent {
  readonly rows = input([1, 2, 3, 4, 5]);
  readonly avatar = input(false);
}
