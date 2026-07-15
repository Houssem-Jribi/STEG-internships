import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-header">
      <div class="page-header-text">
        <h1 class="page-title">{{ title() }}</h1>
        @if (description()) {
          <p class="page-description">{{ description() }}</p>
        }
      </div>
      <div class="page-header-actions">
        <ng-content />
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
    }
    .page-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--steg-text);
      margin: 0;
    }
    .page-description {
      font-size: 0.875rem;
      color: var(--steg-text-muted);
      margin-top: 0.25rem;
    }
    .page-header-actions {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
  `],
})
export class PageHeaderComponent {
  readonly title = input.required<string>();
  readonly description = input<string>();
}
