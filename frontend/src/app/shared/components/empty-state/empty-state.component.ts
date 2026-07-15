import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="empty-state">
      <i [class]="icon()" class="empty-icon"></i>
      <h3 class="empty-title">{{ title() }}</h3>
      <p class="empty-message">{{ message() }}</p>
      <ng-content />
    </div>
  `,
  styles: [`
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 3rem 1.5rem;
      text-align: center;
    }
    .empty-icon {
      font-size: 3rem;
      color: var(--steg-border);
      margin-bottom: 1rem;
    }
    .empty-title {
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--steg-text);
      margin: 0 0 0.4rem;
    }
    .empty-message {
      font-size: 0.875rem;
      color: var(--steg-text-muted);
      max-width: 400px;
      margin: 0;
    }
  `],
})
export class EmptyStateComponent {
  readonly title = input('Aucun résultat');
  readonly message = input('Aucune donnée à afficher pour le moment.');
  readonly icon = input('pi pi-inbox');
}
