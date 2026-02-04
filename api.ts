
import { Offer, ServiceStatus, AuditLog, OperatorTicket, MailLog } from '../types';

const STORAGE_KEY = 'hackstm_bids';
const AUDIT_STORAGE_KEY = 'hackstm_audit_logs';
const MAILBOX_STORAGE_KEY = 'hackstm_operator_mailbox';
const MAILLOG_STORAGE_KEY = 'hackstm_mail_server_logs';
const MASTER_SUPPORT_EMAIL = 'sversan@icloud.com';

const getStoredOffers = (): Offer[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

const setStoredOffers = (offers: Offer[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(offers));
};

const getStoredLogs = (): AuditLog[] => {
  const stored = localStorage.getItem(AUDIT_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

const setStoredLogs = (logs: AuditLog[]) => {
  localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(logs));
};

const getStoredTickets = (): OperatorTicket[] => {
  const stored = localStorage.getItem(MAILBOX_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

const setStoredTickets = (tickets: OperatorTicket[]) => {
  localStorage.setItem(MAILBOX_STORAGE_KEY, JSON.stringify(tickets));
};

const getStoredMailLogs = (): MailLog[] => {
  const stored = localStorage.getItem(MAILLOG_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

const setStoredMailLogs = (logs: MailLog[]) => {
  localStorage.setItem(MAILLOG_STORAGE_KEY, JSON.stringify(logs));
};

export const api = {
  getOffers: async (): Promise<Offer[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return getStoredOffers().sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  createOffer: async (offerData: Omit<Offer, 'id' | 'status' | 'createdAt'>): Promise<Offer> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const newOffer: Offer = {
      ...offerData,
      id: Math.random().toString(36).substr(2, 9),
      status: ServiceStatus.PENDING,
      createdAt: new Date().toISOString()
    };
    const current = getStoredOffers();
    setStoredOffers([...current, newOffer]);
    
    // 1. Create Internal Ticket
    await api.sendOperatorEmail(newOffer);
    
    // 2. Simulate SMTP Traffic to sversan@icloud.com
    await api.logMailTraffic(newOffer);
    
    return newOffer;
  },

  updateOfferStatus: async (id: string, status: ServiceStatus): Promise<Offer> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    const current = getStoredOffers();
    const updated = current.map(o => o.id === id ? { ...o, status } : o);
    setStoredOffers(updated);
    const result = updated.find(o => o.id === id);
    if (!result) throw new Error("Offer not found");
    return result;
  },

  logAuditAction: async (offerId: string, action: string): Promise<AuditLog> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    const newLog: AuditLog = {
      id: Math.random().toString(36).substr(2, 9),
      offerId,
      action,
      timestamp: new Date().toISOString()
    };
    const current = getStoredLogs();
    setStoredLogs([newLog, ...current]);
    return newLog;
  },

  getAuditLogs: async (): Promise<AuditLog[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return getStoredLogs();
  },

  logMailTraffic: async (offer: Offer) => {
    const newMailLog: MailLog = {
      id: `SMTP-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      timestamp: new Date().toISOString(),
      recipient: MASTER_SUPPORT_EMAIL,
      subject: `[HacksTM] New Service Request from ${offer.clientName}`,
      status: 'SENT',
      logs: [
        '220 smtp.hackstm.local ESMTP Postfix',
        `EHLO client.hackstm.local`,
        '250-smtp.hackstm.local',
        '250-PIPELINING',
        '250-SIZE 10240000',
        '250 AUTH PLAIN LOGIN',
        `MAIL FROM: <system@hackstm.ro>`,
        '250 2.1.0 Ok',
        `RCPT TO: <${MASTER_SUPPORT_EMAIL}>`,
        '250 2.1.5 Ok',
        'DATA',
        '354 End data with <CR><LF>.<CR><LF>',
        `Subject: ${offer.serviceType} Request`,
        `Client: ${offer.clientName} (${offer.clientEmail})`,
        `Price: ${offer.proposedPrice} RON`,
        '.',
        '250 2.0.0 Ok: queued as virtual_relay'
      ]
    };
    const current = getStoredMailLogs();
    setStoredMailLogs([newMailLog, ...current]);
  },

  getMailLogs: async (): Promise<MailLog[]> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return getStoredMailLogs();
  },

  sendOperatorEmail: async (offer: Offer): Promise<OperatorTicket> => {
    const now = new Date();
    const slaDate = new Date(now.getTime() + 2 * 60 * 60 * 1000); // 2 Hours SLA
    
    const newTicket: OperatorTicket = {
      id: `TICKET-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      clientName: offer.clientName,
      clientEmail: offer.clientEmail,
      requestType: offer.serviceType,
      details: offer.description,
      receivedAt: now.toISOString(),
      slaDeadline: slaDate.toISOString(),
      status: 'QUEUED',
      dispatchedTo: MASTER_SUPPORT_EMAIL
    };
    
    const current = getStoredTickets();
    setStoredTickets([newTicket, ...current]);
    return newTicket;
  },

  getOperatorTickets: async (): Promise<OperatorTicket[]> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    return getStoredTickets();
  }
};
