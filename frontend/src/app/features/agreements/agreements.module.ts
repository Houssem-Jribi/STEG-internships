import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { AgreementsRoutingModule } from './agreements-routing.module';
import { AgreementListComponent } from './agreement-list/agreement-list.component';

@NgModule({
  declarations: [
    AgreementListComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    AgreementsRoutingModule,
  ],
})
export class AgreementsModule {}
