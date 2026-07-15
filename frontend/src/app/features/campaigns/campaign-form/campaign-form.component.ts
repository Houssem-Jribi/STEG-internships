import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-campaign-form',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './campaign-form.component.html',
  styleUrls: ['./campaign-form.component.css'],
})
export class CampaignFormComponent {
  form = { title: '', description: '' };
  onSubmit(): void { alert('Campagne créée avec succès (simulation)'); }
}
