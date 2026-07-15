import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-audit-log',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './audit-log.component.html',
  styleUrls: ['./audit-log.component.css'],
})
export class AuditLogComponent {
  logs = [
    { id: 1, timestamp: '14/07/2026 18:30:12', user: 'Khaled Trabelsi', role: 'Administrateur', action: 'Connexion système', type: 'LOGIN', entity: 'Session', ip: '192.168.1.45' },
    { id: 2, timestamp: '14/07/2026 18:15:00', user: 'Sonia Ben Ammar', role: 'Responsable RH', action: 'Création campagne', type: 'CREATE', entity: 'Campagne PFE 2027', ip: '192.168.1.112' },
    { id: 3, timestamp: '14/07/2026 17:45:33', user: 'Mourad Bouazizi', role: 'Encadrant', action: 'Mise à jour statut', type: 'UPDATE', entity: 'Tâche TASK-001', ip: '10.0.0.5' },
  ];
}
