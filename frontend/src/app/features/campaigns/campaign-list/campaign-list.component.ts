import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

@Component({
  selector: 'app-campaign-list',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './campaign-list.component.html',
  styleUrls: ['./campaign-list.component.css'],
})
export class CampaignListComponent {
  campaigns = [
    { id: '1', reference: 'CAMP-2027-001', title: 'Campagne Été 2027', projectCount: 8, status: 'ACTIVE', createdAt: '01 déc. 2026' },
    { id: '2', reference: 'CAMP-2027-002', title: 'Campagne PFE 2027', projectCount: 12, status: 'ACTIVE', createdAt: '15 nov. 2026' },
    { id: '3', reference: 'CAMP-2026-003', title: 'Campagne Été 2026', projectCount: 6, status: 'CLOSED', createdAt: '01 déc. 2025' },
    { id: '4', reference: 'CAMP-2027-004', title: 'Campagne Initiation 2027', projectCount: 0, status: 'DRAFT', createdAt: '10 janv. 2027' },
  ];

  readonly filteredCampaigns = signal(this.campaigns);

  onSearch(event: Event): void {
    const query = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredCampaigns.set(
      this.campaigns.filter(c => c.title.toLowerCase().includes(query) || c.reference.toLowerCase().includes(query))
    );
  }
}
