import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { ApplicationsRoutingModule } from './applications-routing.module';
import { ApplicationListComponent } from './application-list/application-list.component';
import { ApplicationDetailComponent } from './application-detail/application-detail.component';

@NgModule({
  declarations: [
    ApplicationListComponent,
    ApplicationDetailComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ApplicationsRoutingModule,
  ],
})
export class ApplicationsModule {}
