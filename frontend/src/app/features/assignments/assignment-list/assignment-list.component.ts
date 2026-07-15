import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-assignment-list', standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './assignment-list.component.html',
  styleUrls: ['./assignment-list.component.css'],
})
export class AssignmentListComponent {
  units = [
    { name: 'Dir. Centrale RH', used: 5, total: 8 },
    { name: 'Dir. Distribution Électricité', used: 8, total: 10 },
    { name: 'District Tunis', used: 6, total: 6 },
    { name: 'District Sfax', used: 3, total: 5 },
    { name: 'District Sousse', used: 2, total: 4 },
    { name: 'Dir. Production & Transport Gaz', used: 4, total: 6 },
  ];
}
