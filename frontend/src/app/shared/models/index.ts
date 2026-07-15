// ============================================================
// STEG Internships 360 — Business Models
// ============================================================

// --- Enums ---

export enum UserRole {
  CANDIDATE = 'CANDIDATE',
  INTERN = 'INTERN',
  SUPERVISOR = 'SUPERVISOR',
  HR_OFFICER = 'HR_OFFICER',
  UNIT_MANAGER = 'UNIT_MANAGER',
  ADMIN = 'ADMIN',
}

export enum CampaignStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  CLOSED = 'CLOSED',
  ARCHIVED = 'ARCHIVED',
}

export enum ProjectStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  APPROVED = 'APPROVED',
  PUBLISHED = 'PUBLISHED',
  CLOSED = 'CLOSED',
  ARCHIVED = 'ARCHIVED',
}

export enum ApplicationStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  TO_REVIEW = 'TO_REVIEW',
  INCOMPLETE = 'INCOMPLETE',
  COMPLETE = 'COMPLETE',
  UNDER_REVIEW = 'UNDER_REVIEW',
  PRESELECTED = 'PRESELECTED',
  INTERVIEW_SCHEDULED = 'INTERVIEW_SCHEDULED',
  WAITING_LIST = 'WAITING_LIST',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  WITHDRAWN = 'WITHDRAWN',
}

export enum InterviewStatus {
  SCHEDULED = 'SCHEDULED',
  CONFIRMED = 'CONFIRMED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  ABSENT = 'ABSENT',
}

export enum InternshipStatus {
  TO_PREPARE = 'TO_PREPARE',
  READY_TO_START = 'READY_TO_START',
  IN_PROGRESS = 'IN_PROGRESS',
  SUSPENDED = 'SUSPENDED',
  EXTENDED = 'EXTENDED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  ARCHIVED = 'ARCHIVED',
}

export enum TaskStatus {
  TO_DO = 'TO_DO',
  IN_PROGRESS = 'IN_PROGRESS',
  TO_REVIEW = 'TO_REVIEW',
  COMPLETED = 'COMPLETED',
  BLOCKED = 'BLOCKED',
  CANCELLED = 'CANCELLED',
}

export enum TaskPriority {
  LOW = 'LOW',
  NORMAL = 'NORMAL',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

export enum AttendanceType {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
  JUSTIFIED_ABSENCE = 'JUSTIFIED_ABSENCE',
  AUTHORIZATION = 'AUTHORIZATION',
  INTERRUPTION = 'INTERRUPTION',
  REMOTE = 'REMOTE',
}

export enum AbsenceRequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
}

export enum AgreementStatus {
  TO_GENERATE = 'TO_GENERATE',
  GENERATED = 'GENERATED',
  SENT = 'SENT',
  PARTIALLY_SIGNED = 'PARTIALLY_SIGNED',
  SIGNED = 'SIGNED',
  REJECTED = 'REJECTED',
  ARCHIVED = 'ARCHIVED',
}

export enum AllowanceStatus {
  NOT_ELIGIBLE = 'NOT_ELIGIBLE',
  TO_CALCULATE = 'TO_CALCULATE',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  PAID = 'PAID',
  SUSPENDED = 'SUSPENDED',
  CANCELLED = 'CANCELLED',
}

export enum EvaluationType {
  INITIAL = 'INITIAL',
  INTERMEDIATE = 'INTERMEDIATE',
  FINAL = 'FINAL',
  SELF_ASSESSMENT = 'SELF_ASSESSMENT',
  INTERN_EVALUATION = 'INTERN_EVALUATION',
  REPORT_EVALUATION = 'REPORT_EVALUATION',
}

export enum DocumentCategory {
  CV = 'CV',
  COVER_LETTER = 'COVER_LETTER',
  IDENTITY = 'IDENTITY',
  ENROLLMENT = 'ENROLLMENT',
  INSURANCE = 'INSURANCE',
  UNIVERSITY_REQUEST = 'UNIVERSITY_REQUEST',
  AGREEMENT = 'AGREEMENT',
  REPORT = 'REPORT',
  EVALUATION = 'EVALUATION',
  CERTIFICATE = 'CERTIFICATE',
  SUPPORTING = 'SUPPORTING',
  OTHER = 'OTHER',
}

export enum InternshipType {
  PFE = 'PFE',
  INITIATION = 'INITIATION',
  IMPROVEMENT = 'IMPROVEMENT',
  VOLUNTARY = 'VOLUNTARY',
  SUMMER = 'SUMMER',
}

// --- Interfaces ---

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  organizationUnitId?: string;
  permissions: string[];
  isActive: boolean;
  lastLogin?: string;
}

export interface Permission {
  id: string;
  code: string;
  label: string;
  module: string;
}

export interface OrganizationUnit {
  id: string;
  name: string;
  type: 'CENTRAL' | 'REGIONAL' | 'DISTRICT' | 'ESTABLISHMENT' | 'DIVISION' | 'SERVICE';
  parentId?: string;
  governorate?: string;
  capacity: number;
  usedCapacity: number;
  managerId?: string;
}

export interface Campaign {
  id: string;
  reference: string;
  title: string;
  description: string;
  status: CampaignStatus;
  createdAt: string;
  updatedAt: string;
  projectCount: number;
}

export interface InternshipProject {
  id: string;
  reference: string;
  title: string;
  campaignId: string;
  campaignTitle?: string;
  organizationUnitId: string;
  organizationUnitName?: string;
  type: InternshipType;
  domain: string;
  specialty?: string;
  description: string;
  objectives: string[];
  missions: string[];
  requiredSkills: string[];
  expectedProfile: string;
  positions: number;
  applicationCount: number;
  applicationDeadline: string;
  startDate: string;
  endDate: string;
  supervisorId?: string;
  supervisorName?: string;
  location: string;
  governorate: string;
  requiredDocuments: DocumentCategory[];
  status: ProjectStatus;
  createdAt: string;
}

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  nationalId: string;
  university: string;
  faculty: string;
  specialty: string;
  level: string;
  address: string;
  governorate: string;
}

export interface Application {
  id: string;
  reference: string;
  candidate: Candidate;
  projectId: string;
  projectTitle?: string;
  status: ApplicationStatus;
  submittedAt: string;
  documents: DocumentMetadata[];
  skills: string[];
  coverLetter?: string;
  availability: string;
  notes: ApplicationNote[];
  history: StatusChange[];
}

export interface ApplicationNote {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: string;
}

export interface StatusChange {
  from: string;
  to: string;
  date: string;
  userId: string;
  userName: string;
  comment?: string;
}

export interface Interview {
  id: string;
  applicationId: string;
  candidateName: string;
  projectTitle: string;
  date: string;
  time: string;
  mode: 'IN_PERSON' | 'REMOTE';
  location?: string;
  participants: string[];
  status: InterviewStatus;
  score?: number;
  comments?: string;
  recommendation?: 'ACCEPT' | 'REJECT' | 'WAITING_LIST';
}

export interface Assignment {
  id: string;
  applicationId: string;
  internId: string;
  projectId: string;
  organizationUnitId: string;
  supervisorId: string;
  supervisorName: string;
  startDate: string;
  endDate: string;
  status: 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
}

export interface Intern {
  id: string;
  reference: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  photo?: string;
  university: string;
  specialty: string;
  projectId: string;
  projectTitle: string;
  organizationUnitId: string;
  organizationUnitName: string;
  supervisorId: string;
  supervisorName: string;
  startDate: string;
  endDate: string;
  progress: number;
  status: InternshipStatus;
}

export interface Internship {
  id: string;
  internId: string;
  projectId: string;
  projectTitle: string;
  organizationUnitName: string;
  supervisorName: string;
  startDate: string;
  endDate: string;
  objectives: string[];
  missions: string[];
  progress: number;
  status: InternshipStatus;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  internId: string;
  internName?: string;
  projectId: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  createdAt: string;
  completedAt?: string;
  comments: TaskComment[];
}

export interface TaskComment {
  id: string;
  content: string;
  authorName: string;
  createdAt: string;
}

export interface WeeklyReport {
  id: string;
  internId: string;
  internName: string;
  weekStart: string;
  weekEnd: string;
  activities: string;
  difficulties: string;
  nextActions: string;
  supervisorComment?: string;
  approved: boolean;
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  internId: string;
  date: string;
  type: AttendanceType;
  note?: string;
}

export interface AbsenceRequest {
  id: string;
  internId: string;
  internName: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: AbsenceRequestStatus;
  supervisorComment?: string;
  createdAt: string;
}

export interface DocumentMetadata {
  id: string;
  name: string;
  category: DocumentCategory;
  fileName: string;
  fileSize: number;
  mimeType: string;
  uploadedAt: string;
  uploadedBy: string;
  status: 'PENDING' | 'VALIDATED' | 'REJECTED';
  version: number;
  comment?: string;
}

export interface Agreement {
  id: string;
  reference: string;
  internId: string;
  internName: string;
  projectTitle: string;
  organizationUnitName: string;
  status: AgreementStatus;
  generatedAt?: string;
  sentAt?: string;
  signedAt?: string;
  signatories: Signatory[];
}

export interface Signatory {
  name: string;
  role: string;
  signed: boolean;
  signedAt?: string;
}

export interface Evaluation {
  id: string;
  internId: string;
  internName: string;
  type: EvaluationType;
  evaluatorId: string;
  evaluatorName: string;
  scores: EvaluationScore[];
  totalScore: number;
  maxScore: number;
  comment: string;
  createdAt: string;
  status: 'DRAFT' | 'COMPLETED';
}

export interface EvaluationScore {
  criterionId: string;
  criterionLabel: string;
  score: number;
  maxScore: number;
  comment?: string;
}

export interface EvaluationCriterion {
  id: string;
  label: string;
  description: string;
  maxScore: number;
  category: string;
}

export interface Allowance {
  id: string;
  internId: string;
  internName: string;
  period: string;
  amount: number;
  status: AllowanceStatus;
  paymentDate?: string;
  paymentReference?: string;
  comment?: string;
}

export interface Certificate {
  id: string;
  reference: string;
  internId: string;
  internName: string;
  projectTitle: string;
  organizationUnitName: string;
  startDate: string;
  endDate: string;
  generatedAt: string;
  verificationCode: string;
  status: 'GENERATED' | 'DOWNLOADED' | 'VERIFIED';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  category: 'APPLICATION' | 'DOCUMENT' | 'INTERVIEW' | 'TASK' | 'EVALUATION' | 'AGREEMENT' | 'SYSTEM';
  link?: string;
  read: boolean;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  date: string;
  userId: string;
  userName: string;
  role: UserRole;
  action: string;
  module: string;
  resource: string;
  result: 'SUCCESS' | 'FAILURE';
  details?: string;
  previousValue?: string;
  newValue?: string;
}

export interface DashboardMetric {
  label: string;
  value: number;
  change?: number;
  changeLabel?: string;
  icon: string;
  color: string;
}

export interface NavigationItem {
  label: string;
  icon: string;
  route?: string;
  children?: NavigationItem[];
  roles?: UserRole[];
  permission?: string;
  badge?: number;
  group?: string;
}
