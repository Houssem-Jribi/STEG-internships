import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AllowanceListComponent } from './allowance-list/allowance-list.component';

const routes: Routes = [
  { path: '', component: AllowanceListComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AllowancesRoutingModule {}
