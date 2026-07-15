import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { InternsRoutingModule } from './interns-routing.module';
import { InternListComponent } from './intern-list/intern-list.component';
import { InternProfileComponent } from './intern-profile/intern-profile.component';

@NgModule({
  declarations: [
    InternListComponent,
    InternProfileComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    InternsRoutingModule,
  ],
})
export class InternsModule {}
