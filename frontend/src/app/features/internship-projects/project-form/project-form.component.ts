import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-project-form',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-form.component.html',
  styleUrls: ['./project-form.component.css'],
})
export class ProjectFormComponent {
  f = { title: '', campaign: '', type: '', domain: '', unit: '', location: '', positions: 1, supervisor: '', objectives: '', missions: '', skills: '', startDate: '', endDate: '', deadline: '' };
  onSubmit(): void { alert('Projet créé avec succès (simulation)'); }
}
