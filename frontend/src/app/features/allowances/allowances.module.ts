import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { AllowancesRoutingModule } from './allowances-routing.module';
import { AllowanceListComponent } from './allowance-list/allowance-list.component';

@NgModule({
  declarations: [
    AllowanceListComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    AllowancesRoutingModule,
  ],
})
export class AllowancesModule {}
