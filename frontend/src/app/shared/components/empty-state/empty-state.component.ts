import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './empty-state.component.html',
  styleUrls: ['./empty-state.component.css'],
})
export class EmptyStateComponent {
  readonly title = input('Aucun résultat');
  readonly message = input('Aucune donnée à afficher pour le moment.');
  readonly icon = input('pi pi-inbox');
}
