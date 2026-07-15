import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { ArchivesRoutingModule } from './archives-routing.module';
import { ArchiveSearchComponent } from './archive-search/archive-search.component';

@NgModule({
  declarations: [
    ArchiveSearchComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ArchivesRoutingModule,
  ],
})
export class ArchivesModule {}
