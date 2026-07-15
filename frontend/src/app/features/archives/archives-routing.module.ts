import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ArchiveSearchComponent } from './archive-search/archive-search.component';

const routes: Routes = [
  { path: '', component: ArchiveSearchComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ArchivesRoutingModule {}
