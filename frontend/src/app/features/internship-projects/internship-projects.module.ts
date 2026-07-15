import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { InternshipProjectsRoutingModule } from './internship-projects-routing.module';
import { ProjectListComponent } from './project-list/project-list.component';
import { ProjectFormComponent } from './project-form/project-form.component';
import { ProjectDetailPageComponent } from './project-detail-page/project-detail-page.component';

@NgModule({
  declarations: [
    ProjectListComponent,
    ProjectFormComponent,
    ProjectDetailPageComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    InternshipProjectsRoutingModule,
  ],
})
export class InternshipProjectsModule {}
