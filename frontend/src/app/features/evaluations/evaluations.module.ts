import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { EvaluationsRoutingModule } from './evaluations-routing.module';
import { EvaluationListComponent } from './evaluation-list/evaluation-list.component';

@NgModule({
  declarations: [
    EvaluationListComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    EvaluationsRoutingModule,
  ],
})
export class EvaluationsModule {}
