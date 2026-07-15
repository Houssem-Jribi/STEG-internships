import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-project-detail',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.css'],
})
export class ProjectDetailComponent {}
