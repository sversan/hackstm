
export enum ServiceStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
  FORWARDED = 'forwarded'
}

export interface Offer {
  id: string;
  clientName: string;
  clientEmail: string;
  serviceType: string;
  description: string;
  proposedPrice: number;
  status: ServiceStatus;
  location: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  offerId: string;
  action: string;
  timestamp: string;
}

export interface MailLog {
  id: string;
  timestamp: string;
  recipient: string;
  subject: string;
  status: 'QUEUED' | 'SENT' | 'RETRYING' | 'ERROR';
  logs: string[];
}

export interface OperatorTicket {
  id: string;
  clientName: string;
  clientEmail: string;
  requestType: string;
  details: string;
  receivedAt: string;
  slaDeadline: string;
  status: 'QUEUED' | 'PROCESSING';
  dispatchedTo: string;
}

export const SERVICE_TYPES = [
  'Instalare Windows',
  'Devirusare',
  'Hardware Diagnostic',
  'Web Development',
  'Networking',
  'Altele'
];
