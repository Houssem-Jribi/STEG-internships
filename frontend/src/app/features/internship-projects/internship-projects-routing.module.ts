import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { roleGuard } from '../../core/guards/role.guard';
import { UserRole } from '../../shared/models';
import { ProjectListComponent } from './project-list/project-list.component';
import { ProjectFormComponent } from './project-form/project-form.component';
import { ProjectDetailPageComponent } from './project-detail-page/project-detail-page.component';

const routes: Routes = [
  { path: '', component: ProjectListComponent },
  { path: 'nouveau', component: ProjectFormComponent, canActivate: [roleGuard], data: { roles: [UserRole.HR_OFFICER, UserRole.ADMIN, UserRole.UNIT_MANAGER] } },
  { path: ':id', component: ProjectDetailPageComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class InternshipProjectsRoutingModule {}
