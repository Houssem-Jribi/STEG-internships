import { Component, ChangeDetectionStrategy } from '@angular/core'; import { FormsModule } from '@angular/forms'; import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
@Component({ selector: 'app-archive-search', standalone: false,  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './archive-search.component.html',
  styleUrls: ['./archive-search.component.css'],
})
export class ArchiveSearchComponent {}
