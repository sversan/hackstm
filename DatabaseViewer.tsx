
import React, { useState, useEffect } from 'react';
import { HACKSTM_SCHEMA } from '../database/schema';
import { api } from '../services/api';
import { Offer, AuditLog, OperatorTicket, MailLog } from '../types';

const DatabaseViewer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'schema' | 'raw' | 'audit' | 'queue' | 'mail'>('schema');
  const [data, setData] = useState<Offer[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [tickets, setTickets] = useState<OperatorTicket[]>([]);
  const [mailLogs, setMailLogs] = useState<MailLog[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const [offers, logs, tks, mails] = await Promise.all([
        api.getOffers(),
        api.getAuditLogs(),
        api.getOperatorTickets(),
        api.getMailLogs()
      ]);
      setData(offers);
      setAuditLogs(logs);
      setTickets(tks);
      setMailLogs(mails);
    };
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black border border-hacks-orange/30 rounded-lg overflow-hidden font-mono shadow-2xl">
      {/* Terminal Header */}
      <div className="bg-gray-900 px-4 py-2 flex items-center justify-between border-b border-hacks-orange/20">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
        </div>
        <div className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center">
          <span className="w-2 h-2 bg-hacks-orange mr-2 animate-pulse"></span>
          HacksTM-Postgres-Console v4.3.1 // SECURE_LINK
        </div>
        <div className="w-10"></div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-hacks-orange/20 overflow-x-auto bg-black">
        <button 
          onClick={() => setActiveTab('schema')}
          className={`px-6 py-3 text-[10px] uppercase tracking-tighter transition-colors whitespace-nowrap ${activeTab === 'schema' ? 'bg-hacks-orange/10 text-hacks-orange border-b-2 border-hacks-orange' : 'text-gray-500 hover:text-gray-300'}`}
        >
          [01] Schema
        </button>
        <button 
          onClick={() => setActiveTab('raw')}
          className={`px-6 py-3 text-[10px] uppercase tracking-tighter transition-colors whitespace-nowrap ${activeTab === 'raw' ? 'bg-hacks-orange/10 text-hacks-orange border-b-2 border-hacks-orange' : 'text-gray-500 hover:text-gray-300'}`}
        >
          [02] Raw Data
        </button>
        <button 
          onClick={() => setActiveTab('audit')}
          className={`px-6 py-3 text-[10px] uppercase tracking-tighter transition-colors whitespace-nowrap ${activeTab === 'audit' ? 'bg-hacks-orange/10 text-hacks-orange border-b-2 border-hacks-orange' : 'text-gray-500 hover:text-gray-300'}`}
        >
          [03] Audit
        </button>
        <button 
          onClick={() => setActiveTab('queue')}
          className={`px-6 py-3 text-[10px] uppercase tracking-tighter transition-colors whitespace-nowrap ${activeTab === 'queue' ? 'bg-white/10 text-[#F5F5DC] border-b-2 border-[#F5F5DC]' : 'text-gray-500 hover:text-gray-300'}`}
        >
          [04] Support Queue
        </button>
        <button 
          onClick={() => setActiveTab('mail')}
          className={`px-6 py-3 text-[10px] uppercase tracking-tighter transition-colors whitespace-nowrap ${activeTab === 'mail' ? 'bg-blue-500/10 text-blue-400 border-b-2 border-blue-400' : 'text-gray-500 hover:text-gray-300'}`}
        >
          [05] Mail Server
        </button>
      </div>

      {/* Content */}
      <div className="p-6 max-h-[600px] overflow-y-auto">
        {activeTab === 'schema' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            {Object.values(HACKSTM_SCHEMA.tables).map(table => (
              <div key={table.name} className="border border-hacks-neon-green/20 rounded bg-hacks-neon-green/5 p-4">
                <h3 className="text-hacks-neon-green font-bold text-sm mb-4 flex items-center">
                  <span className="mr-2">TABLE</span>
                  <span className="bg-hacks-neon-green text-black px-2 py-0.5 rounded text-[10px] uppercase">public.{table.name}</span>
                </h3>
                <div className="grid grid-cols-1 gap-1">
                  <div className="grid grid-cols-3 text-[10px] text-gray-500 border-b border-hacks-neon-green/10 pb-2 mb-2">
                    <span>COLUMN NAME</span>
                    <span>DATA TYPE</span>
                    <span>CONSTRAINTS</span>
                  </div>
                  {table.columns.map(col => (
                    <div key={col.name} className="grid grid-cols-3 text-xs py-1 border-b border-white/5 last:border-0">
                      <span className="text-white font-semibold">{col.name}</span>
                      <span className="text-hacks-orange/80">{col.type}</span>
                      <span className="text-gray-500 italic text-[10px]">{col.constraints?.join(', ') || '-'}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'raw' && (
          <div className="space-y-4 animate-in slide-in-from-left-4 duration-300">
            <div className="bg-gray-900/50 p-4 rounded border border-gray-800">
              <pre className="text-xs text-hacks-neon-green leading-relaxed overflow-x-auto">
                {JSON.stringify(data, null, 2)}
              </pre>
            </div>
          </div>
        )}

        {activeTab === 'audit' && (
          <div className="space-y-2 animate-in slide-in-from-bottom-4 duration-300 font-mono text-[11px]">
            {auditLogs.length === 0 ? (
              <p className="text-gray-600 italic">No audit sequences recorded in the current session...</p>
            ) : (
              auditLogs.map(log => (
                <div key={log.id} className="flex space-x-4 border-b border-white/5 py-2 hover:bg-white/5 transition-colors">
                  <span className="text-gray-500">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                  <span className="text-hacks-orange font-bold">{log.id.toUpperCase()}</span>
                  <span className="text-white">ACTION:</span>
                  <span className={`font-bold ${log.action.includes('ACCEPTED') ? 'text-hacks-neon-green' : log.action.includes('REJECTED') ? 'text-hacks-neon-red' : 'text-blue-400'}`}>
                    {log.action}
                  </span>
                  <span className="text-gray-500">TARGET_ID: {log.offerId}</span>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'queue' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="bg-[#F5F5DC]/10 border border-[#F5F5DC]/30 p-4 rounded flex justify-between items-center">
              <div className="text-[10px] text-[#F5F5DC] font-bold uppercase tracking-widest">
                Priority Mailbox: Next Operator Pending
              </div>
              <div className="text-[10px] text-gray-500 uppercase">
                Global SLA Target: 120min
              </div>
            </div>
            {tickets.map(ticket => (
              <div key={ticket.id} className="bg-gray-900/40 border-l-4 border-[#F5F5DC] p-4 flex flex-col space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-[10px] text-gray-500 mb-1">ID: {ticket.id} // RECEIVED: {new Date(ticket.receivedAt).toLocaleTimeString()}</div>
                    <h4 className="text-[#F5F5DC] font-bold text-sm">FROM: {ticket.clientName}</h4>
                  </div>
                  <div className="text-right">
                    <div className="text-[#F5F5DC] text-[10px] font-bold uppercase mb-1">SLA DEADLINE</div>
                    <div className="text-white font-mono text-xs animate-pulse">{new Date(ticket.slaDeadline).toLocaleTimeString()}</div>
                  </div>
                </div>
                <div className="text-gray-400 text-xs italic bg-black/30 p-2 rounded">"{ticket.details}"</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'mail' && (
          <div className="space-y-4 animate-in zoom-in-95 duration-300">
            <div className="bg-blue-500/5 border border-blue-400/20 p-4 rounded mb-6">
              <div className="text-blue-400 font-mono text-xs uppercase tracking-widest mb-1 flex items-center">
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></span>
                SMTP Relay Status: OPERATIONAL
              </div>
              <p className="text-gray-500 text-[10px]">Virtual Postfix/Master listener is active. Monitoring traffic to sversan@icloud.com...</p>
            </div>

            {mailLogs.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-gray-800 rounded">
                <p className="text-gray-600 font-mono text-xs uppercase tracking-widest">No outbound traffic detected.</p>
              </div>
            ) : (
              mailLogs.map(mail => (
                <div key={mail.id} className="bg-gray-900 border border-white/5 rounded overflow-hidden">
                  <div className="bg-blue-400/10 px-4 py-2 flex justify-between items-center border-b border-white/5">
                    <span className="text-blue-400 text-[10px] font-bold uppercase">{mail.id} // {mail.status}</span>
                    <span className="text-gray-500 text-[10px]">{new Date(mail.timestamp).toLocaleTimeString()}</span>
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-white font-mono mb-1">TO: {mail.recipient}</div>
                    <div className="text-[10px] text-gray-500 font-mono mb-4 italic">SUBJECT: {mail.subject}</div>
                    <div className="bg-black/80 p-3 rounded font-mono text-[9px] text-blue-300 leading-tight border border-white/5">
                      {mail.logs.map((line, i) => (
                        <div key={i} className="flex">
                          <span className="text-gray-600 mr-4 select-none">{(i+1).toString().padStart(2, '0')}</span>
                          <span>{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Footer Status */}
      <div className="bg-hacks-orange/5 px-4 py-2 text-[10px] text-hacks-orange/50 flex justify-between border-t border-hacks-orange/10">
        <span className="flex items-center">
          <span className="w-1.5 h-1.5 bg-hacks-neon-green rounded-full mr-2"></span>
          LINK_STATE: SECURE
        </span>
        <span>MAIL_TRAFFIC_LOGS: {mailLogs.length}</span>
        <span>RELAY_DESTINATION: sversan@icloud.com</span>
      </div>
    </div>
  );
};

export default DatabaseViewer;
