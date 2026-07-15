import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InternListComponent } from './intern-list/intern-list.component';
import { InternProfileComponent } from './intern-profile/intern-profile.component';

const routes: Routes = [
  { path: '', component: InternListComponent },
  { path: ':id', component: InternProfileComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class InternsRoutingModule {}
