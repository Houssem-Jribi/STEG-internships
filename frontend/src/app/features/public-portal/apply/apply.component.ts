import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-apply',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './apply.component.html',
  styleUrls: ['./apply.component.css'],
})
export class ApplyComponent {
  onSubmit(): void { alert('Candidature soumise ! Un email de confirmation a été envoyé.'); }
}
