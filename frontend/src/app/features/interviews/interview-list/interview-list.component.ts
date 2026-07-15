import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-interview-list', standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './interview-list.component.html',
  styleUrls: ['./interview-list.component.css'],
})
export class InterviewListComponent {
  interviews = [
    { date: '20 janv. 2027', time: '09:00', candidate: 'Amina Ben Salem', project: 'Système SCADA', mode: 'Présentiel', status: 'SCHEDULED' },
    { date: '20 janv. 2027', time: '10:30', candidate: 'Karim Jouini', project: 'Portail RH', mode: 'À distance', status: 'CONFIRMED' },
    { date: '18 janv. 2027', time: '14:00', candidate: 'Fatma Trabelsi', project: 'Système SCADA', mode: 'Présentiel', status: 'COMPLETED' },
  ];
}
