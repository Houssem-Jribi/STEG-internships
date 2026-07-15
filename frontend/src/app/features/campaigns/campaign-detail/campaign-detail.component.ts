import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-campaign-detail',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './campaign-detail.component.html',
  styleUrls: ['./campaign-detail.component.css'],
})
export class CampaignDetailComponent {
  readonly id = input<string>();
}
