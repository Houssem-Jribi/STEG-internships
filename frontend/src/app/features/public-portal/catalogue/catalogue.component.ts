import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-catalogue',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './catalogue.component.html',
  styleUrls: ['./catalogue.component.css'],
})
export class CatalogueComponent {
  projects = [
    { id: '1', type: 'Projet de Fin d\'Études (PFE)', title: 'Développement d\'un système de supervision SCADA', location: 'Tunis — Siège', unit: 'Dir. Distribution Électricité', desc: 'Concevoir et développer un système de supervision SCADA pour le suivi en temps réel du réseau de distribution électrique national.', deadline: '28 fév. 2027', tags: ['Informatique', 'SCADA', 'Angular'] },
    { id: '2', type: 'Stage de perfectionnement', title: 'Audit de sécurité réseau et implémentation de solutions', location: 'Tunis', unit: 'Dir. Systèmes d\'Information', desc: 'Réaliser un audit complet de la sécurité du réseau interne et proposer des recommandations d\'amélioration.', deadline: '15 mars 2027', tags: ['Cybersécurité', 'Réseau'] },
    { id: '3', type: 'Projet de Fin d\'Études (PFE)', title: 'Mise en place d\'un portail RH interne', location: 'Sfax', unit: 'Dir. Centrale RH', desc: 'Développement d\'une plateforme web pour la gestion des demandes RH des collaborateurs de la STEG.', deadline: '10 mars 2027', tags: ['Informatique', 'Développement Web'] },
  ];
}
