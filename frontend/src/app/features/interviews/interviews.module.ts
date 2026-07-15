import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { InterviewsRoutingModule } from './interviews-routing.module';
import { InterviewListComponent } from './interview-list/interview-list.component';

@NgModule({
  declarations: [
    InterviewListComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    InterviewsRoutingModule,
  ],
})
export class InterviewsModule {}
