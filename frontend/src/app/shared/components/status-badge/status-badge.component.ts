import { Component, ChangeDetectionStrategy, input } from '@angular/core';

const STATUS_MAP: Record<string, { label: string; cssClass: string }> = {
  DRAFT: { label: 'Brouillon', cssClass: 'badge-draft' },
  ACTIVE: { label: 'Active', cssClass: 'badge-active' },
  CLOSED: { label: 'Clôturée', cssClass: 'badge-closed' },
  ARCHIVED: { label: 'Archivée', cssClass: 'badge-archived' },
  SUBMITTED: { label: 'Soumis', cssClass: 'badge-info' },
  APPROVED: { label: 'Approuvé', cssClass: 'badge-success' },
  PUBLISHED: { label: 'Publié', cssClass: 'badge-active' },
  TO_REVIEW: { label: 'À examiner', cssClass: 'badge-warning' },
  INCOMPLETE: { label: 'Incomplet', cssClass: 'badge-warning' },
  COMPLETE: { label: 'Complet', cssClass: 'badge-success' },
  UNDER_REVIEW: { label: 'En cours d\'examen', cssClass: 'badge-info' },
  PRESELECTED: { label: 'Présélectionné', cssClass: 'badge-info' },
  INTERVIEW_SCHEDULED: { label: 'Entretien planifié', cssClass: 'badge-info' },
  WAITING_LIST: { label: 'Liste d\'attente', cssClass: 'badge-warning' },
  ACCEPTED: { label: 'Accepté', cssClass: 'badge-success' },
  REJECTED: { label: 'Rejeté', cssClass: 'badge-danger' },
  WITHDRAWN: { label: 'Retiré', cssClass: 'badge-closed' },
  SCHEDULED: { label: 'Planifié', cssClass: 'badge-info' },
  CONFIRMED: { label: 'Confirmé', cssClass: 'badge-success' },
  COMPLETED: { label: 'Terminé', cssClass: 'badge-success' },
  CANCELLED: { label: 'Annulé', cssClass: 'badge-danger' },
  ABSENT: { label: 'Absent', cssClass: 'badge-danger' },
  TO_PREPARE: { label: 'À préparer', cssClass: 'badge-draft' },
  READY_TO_START: { label: 'Prêt', cssClass: 'badge-info' },
  IN_PROGRESS: { label: 'En cours', cssClass: 'badge-active' },
  SUSPENDED: { label: 'Suspendu', cssClass: 'badge-warning' },
  EXTENDED: { label: 'Prolongé', cssClass: 'badge-info' },
  TO_DO: { label: 'À faire', cssClass: 'badge-draft' },
  TO_REVIEW_TASK: { label: 'À valider', cssClass: 'badge-warning' },
  BLOCKED: { label: 'Bloqué', cssClass: 'badge-danger' },
  PENDING: { label: 'En attente', cssClass: 'badge-warning' },
  TO_GENERATE: { label: 'À générer', cssClass: 'badge-draft' },
  GENERATED: { label: 'Généré', cssClass: 'badge-info' },
  SENT: { label: 'Envoyé', cssClass: 'badge-info' },
  PARTIALLY_SIGNED: { label: 'Part. signé', cssClass: 'badge-warning' },
  SIGNED: { label: 'Signé', cssClass: 'badge-success' },
  NOT_ELIGIBLE: { label: 'Non éligible', cssClass: 'badge-closed' },
  TO_CALCULATE: { label: 'À calculer', cssClass: 'badge-draft' },
  PAID: { label: 'Payé', cssClass: 'badge-success' },
  PRESENT: { label: 'Présent', cssClass: 'badge-success' },
  LATE: { label: 'Retard', cssClass: 'badge-warning' },
  JUSTIFIED_ABSENCE: { label: 'Absence justifiée', cssClass: 'badge-info' },
  AUTHORIZATION: { label: 'Autorisation', cssClass: 'badge-info' },
  REMOTE: { label: 'Télétravail', cssClass: 'badge-info' },
};

@Component({
  selector: 'app-status-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="status-badge" [class]="getClass()">{{ getLabel() }}</span>
  `,
  styles: [`
    .status-badge {
      display: inline-flex;
      align-items: center;
      padding: 0.2rem 0.6rem;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
      white-space: nowrap;
    }
    .badge-draft { background: #F0F4F8; color: #627D98; }
    .badge-active { background: #E8F2FA; color: #0060A0; }
    .badge-info { background: #E8F2FA; color: #0060A0; }
    .badge-success { background: #ECFDF5; color: #15803D; }
    .badge-warning { background: #FFFBEB; color: #B7791F; }
    .badge-danger { background: #FEF2F2; color: #C53030; }
    .badge-closed { background: #F0F4F8; color: #627D98; }
    .badge-archived { background: #F0F4F8; color: #9FB3C8; }
  `],
})
export class StatusBadgeComponent {
  readonly status = input.required<string>();

  getLabel(): string {
    return STATUS_MAP[this.status()]?.label ?? this.status();
  }

  getClass(): string {
    return 'status-badge ' + (STATUS_MAP[this.status()]?.cssClass ?? 'badge-draft');
  }
}
