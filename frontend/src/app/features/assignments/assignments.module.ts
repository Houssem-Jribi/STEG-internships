import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { AssignmentsRoutingModule } from './assignments-routing.module';
import { AssignmentListComponent } from './assignment-list/assignment-list.component';

@NgModule({
  declarations: [
    AssignmentListComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    AssignmentsRoutingModule,
  ],
})
export class AssignmentsModule {}
