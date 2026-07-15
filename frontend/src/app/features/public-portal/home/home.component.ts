import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  heroStats = [
    { value: '120+', label: 'Projets de stage par an' },
    { value: '8', label: 'Districts couverts' },
    { value: '95%', label: 'Taux de satisfaction' },
    { value: '10', label: 'Domaines d\'expertise' },
  ];

  steps = [
    { num: '1', icon: 'pi pi-search', title: 'Explorez', desc: 'Parcourez les projets de stage disponibles dans votre domaine.' },
    { num: '2', icon: 'pi pi-file-edit', title: 'Postulez', desc: 'Soumettez votre candidature avec les documents requis.' },
    { num: '3', icon: 'pi pi-comments', title: 'Entretien', desc: 'Participez à un entretien avec l\'équipe d\'accueil.' },
    { num: '4', icon: 'pi pi-check-circle', title: 'Démarrez', desc: 'Intégrez votre structure d\'accueil et démarrez votre stage.' },
  ];

  domains = [
    { icon: 'pi pi-bolt', name: 'Génie électrique' },
    { icon: 'pi pi-desktop', name: 'Informatique' },
    { icon: 'pi pi-shield', name: 'Cybersécurité' },
    { icon: 'pi pi-cog', name: 'Génie industriel' },
    { icon: 'pi pi-wrench', name: 'Maintenance' },
    { icon: 'pi pi-sun', name: 'Énergies renouvelables' },
    { icon: 'pi pi-microchip-ai', name: 'Automatisme' },
    { icon: 'pi pi-users', name: 'Ressources humaines' },
    { icon: 'pi pi-chart-line', name: 'Finance' },
    { icon: 'pi pi-database', name: 'Data & IA' },
  ];

  advantages = [
    { icon: 'pi pi-building', title: 'Entreprise nationale de référence', desc: 'Intégrez l\'un des plus grands employeurs de Tunisie avec plus de 13 000 collaborateurs.' },
    { icon: 'pi pi-graduation-cap', title: 'Encadrement de qualité', desc: 'Bénéficiez d\'un encadrement par des ingénieurs et techniciens expérimentés.' },
    { icon: 'pi pi-map', title: 'Présence nationale', desc: 'Des opportunités dans tous les gouvernorats de la Tunisie.' },
  ];

  faqs = [
    { q: 'Qui peut postuler à un stage à la STEG ?', a: 'Tout étudiant inscrit dans un établissement d\'enseignement supérieur tunisien ou étranger peut postuler, selon les conditions définies par chaque projet de stage.' },
    { q: 'Quels sont les types de stage proposés ?', a: 'La STEG propose des stages d\'initiation, de perfectionnement, des projets de fin d\'études (PFE), des stages volontaires et des stages d\'été.' },
    { q: 'Comment suivre ma candidature ?', a: 'Après soumission, vous recevez une référence unique. Utilisez la page « Suivi de candidature » pour consulter l\'état de votre dossier en temps réel.' },
    { q: 'Les stages sont-ils rémunérés ?', a: 'La rémunération dépend du type et de la durée du stage. Les détails sont communiqués après acceptation de votre candidature.' },
  ];
}
