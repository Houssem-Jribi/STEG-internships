import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-admin-page',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './admin-page.component.html',
  styleUrls: ['./admin-page.component.css'],
})
export class AdminPageComponent {
  users = [
    { name: 'Khaled Trabelsi', email: 'ktrabelsi@steg.tn', role: 'Administrateur', lastLogin: 'Il y a 5 min', status: 'ACTIVE' },
    { name: 'Sonia Ben Ammar', email: 'sbenammar@steg.tn', role: 'Responsable RH', lastLogin: 'Hier', status: 'ACTIVE' },
    { name: 'Mourad Bouazizi', email: 'mbouazizi@steg.tn', role: 'Encadrant', lastLogin: 'Il y a 2 jours', status: 'ACTIVE' },
  ];
}
