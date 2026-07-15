import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-intern-profile', standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './intern-profile.component.html',
  styleUrls: ['./intern-profile.component.css'],
})
export class InternProfileComponent { readonly id = input<string>(); }
