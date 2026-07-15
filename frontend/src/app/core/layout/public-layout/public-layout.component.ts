import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-public-layout',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './public-layout.component.html',
  styleUrls: ['./public-layout.component.css'],
})
export class PublicLayoutComponent {}
