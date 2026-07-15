import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { AttendanceRoutingModule } from './attendance-routing.module';
import { AttendancePageComponent } from './attendance-page/attendance-page.component';

@NgModule({
  declarations: [
    AttendancePageComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    AttendanceRoutingModule,
  ],
})
export class AttendanceModule {}
