import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { CampaignsRoutingModule } from './campaigns-routing.module';
import { CampaignListComponent } from './campaign-list/campaign-list.component';
import { CampaignFormComponent } from './campaign-form/campaign-form.component';
import { CampaignDetailComponent } from './campaign-detail/campaign-detail.component';

@NgModule({
  declarations: [
    CampaignListComponent,
    CampaignFormComponent,
    CampaignDetailComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    CampaignsRoutingModule,
  ],
})
export class CampaignsModule {}
