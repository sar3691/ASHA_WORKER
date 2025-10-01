
export enum UserRole {
  ASHA = 'ASHA',
  Mother = 'Mother',
  Child = 'Child/Caregiver',
  Doctor = 'Doctor',
}

export enum RiskLevel {
  High = 'High risk',
  Moderate = 'Moderate',
  OK = 'OK',
}

export interface Patient {
  id: string;
  name: string;
  phone?: string;
  dob: string;
  riskLevel: RiskLevel;
  type: 'Mother' | 'Child';
  edd?: string; // Estimated Due Date
  lastVisit?: string;
  overdueTasks: number;
}

export enum TaskType {
    ANC = 'ANC',
    Vaccine = 'Vaccine',
    FollowUp = 'Follow-up',
}

export enum TaskStatus {
    Overdue = 'Overdue',
    Due = 'Due',
    Upcoming = 'Upcoming',
    Done = 'Done',
}

export interface Task {
    id: string;
    title: string;
    dueDate: string;
    patient: Patient;
    type: TaskType;
    status: TaskStatus;
}
