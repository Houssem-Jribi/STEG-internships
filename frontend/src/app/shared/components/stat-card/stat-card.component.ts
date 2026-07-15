import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stat-card">
      <div class="stat-icon-wrap" [style.background]="iconBg()">
        <i [class]="icon()" [style.color]="iconColor()"></i>
      </div>
      <div class="stat-content">
        <span class="stat-label">{{ label() }}</span>
        <span class="stat-value">{{ value() }}</span>
        @if (change() !== undefined) {
          <span class="stat-change" [class.positive]="(change() ?? 0) >= 0" [class.negative]="(change() ?? 0) < 0">
            <i [class]="(change() ?? 0) >= 0 ? 'pi pi-arrow-up' : 'pi pi-arrow-down'"></i>
            {{ change() }}%
          </span>
        }
      </div>
    </div>
  `,
  styles: [`
    .stat-card {
      background: var(--steg-surface);
      border: 1px solid var(--steg-border-light);
      border-radius: var(--steg-radius-lg);
      padding: 1.25rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      box-shadow: var(--steg-shadow-sm);
      transition: box-shadow var(--steg-transition);
    }
    .stat-card:hover {
      box-shadow: var(--steg-shadow);
    }
    .stat-icon-wrap {
      width: 48px;
      height: 48px;
      border-radius: var(--steg-radius);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
      flex-shrink: 0;
    }
    .stat-content {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .stat-label {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--steg-text-muted);
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
    .stat-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--steg-text);
      line-height: 1.2;
    }
    .stat-change {
      font-size: 0.75rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 0.2rem;
      margin-top: 0.15rem;
    }
    .stat-change.positive { color: var(--steg-success); }
    .stat-change.negative { color: var(--steg-danger); }
    .stat-change i { font-size: 0.65rem; }
  `],
})
export class StatCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly icon = input('pi pi-chart-line');
  readonly iconColor = input('var(--steg-primary)');
  readonly iconBg = input('var(--steg-primary-light)');
  readonly change = input<number>();
}
