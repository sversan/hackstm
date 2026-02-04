
import React, { useState } from 'react';
import { api } from '../services/api';
import { SERVICE_TYPES } from '../types';

interface BidFormProps {
  onSuccess: () => void;
}

const BidForm: React.FC<BidFormProps> = ({ onSuccess }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [price, setPrice] = useState(60);
  const [service, setService] = useState(SERVICE_TYPES[0]);
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastSubmittedData, setLastSubmittedData] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = {
      clientName: name,
      clientEmail: email,
      proposedPrice: price,
      serviceType: service,
      description: description,
      location: 'Lugoj'
    };
    
    try {
      await api.createOffer(formData);
      setLastSubmittedData(formData);
      setShowSuccess(true);
      setName('');
      setEmail('');
      setPrice(60);
      setDescription('');
      onSuccess();
    } catch (error) {
      alert('Eroare la trimiterea ofertei.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const triggerRealEmail = () => {
    if (!lastSubmittedData) return;
    const subject = encodeURIComponent(`[HacksTM] Request from ${lastSubmittedData.clientName}`);
    const body = encodeURIComponent(
      `NEW SERVICE REQUEST\n` +
      `-------------------\n` +
      `Client: ${lastSubmittedData.clientName}\n` +
      `Email: ${lastSubmittedData.clientEmail}\n` +
      `Service: ${lastSubmittedData.serviceType}\n` +
      `Price: ${lastSubmittedData.proposedPrice} RON\n` +
      `Details: ${lastSubmittedData.description || 'N/A'}\n\n` +
      `Sent via HacksTM Protocol.`
    );
    window.location.href = `mailto:sversan@icloud.com?subject=${subject}&body=${body}`;
  };

  if (showSuccess) {
    return (
      <div className="bg-hacks-dark/80 border-2 border-hacks-neon-green p-8 rounded-lg shadow-neon-green text-center animate-in zoom-in duration-300">
        <div className="w-16 h-16 bg-hacks-neon-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-hacks-neon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h2 className="text-white font-mono font-bold text-xl mb-4 uppercase">Protocol Succesful</h2>
        <p className="text-hacks-neon-green font-mono text-sm leading-relaxed mb-6">
          Thank you for contacting our service. We will get back to you as soon as your problem is handled by our technician and solved definitively.
        </p>
        
        <div className="bg-black/50 border border-white/10 p-4 rounded mb-6 text-left">
          <p className="text-[10px] text-gray-500 font-mono uppercase mb-2">Technical Dispatch Status:</p>
          <div className="flex items-center text-xs text-white font-mono">
            <span className="w-2 h-2 bg-hacks-neon-green rounded-full mr-2 animate-pulse"></span>
            Simulated background transmission to sversan@icloud.com: [OK]
          </div>
          <div className="mt-4 pt-4 border-t border-white/5">
             <p className="text-[9px] text-hacks-orange font-mono mb-2 uppercase">Real Delivery Option:</p>
             <button 
              onClick={triggerRealEmail}
              className="w-full bg-hacks-orange hover:bg-hacks-neon-green text-black font-bold py-2 text-[10px] uppercase transition-all flex items-center justify-center"
             >
                <svg className="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                OPEN MAIL CLIENT (ACTUAL SEND)
             </button>
             <p className="text-[8px] text-gray-600 mt-2 font-mono italic">
               *Note: Browsers require user interaction to send real emails to third-party inboxes.
             </p>
          </div>
        </div>

        <button 
          onClick={() => setShowSuccess(false)}
          className="text-gray-500 hover:text-white text-xs font-mono uppercase underline"
        >
          Dismiss System Notification
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Contact Section */}
      <div className="bg-black/40 border border-hacks-neon-green/30 p-4 rounded flex items-center justify-between mb-4">
        <div>
          <div className="text-hacks-neon-green font-mono text-[10px] uppercase tracking-widest mb-1">Direct Contact Protocol</div>
          <div className="text-white font-mono text-xs font-bold">sversan@icloud.com</div>
        </div>
        <div className="flex space-x-2">
           <div className="w-2 h-2 rounded-full bg-hacks-neon-green animate-pulse"></div>
           <div className="w-2 h-2 rounded-full bg-hacks-neon-green opacity-50"></div>
        </div>
      </div>

      <div className="bg-hacks-dark/50 border-2 border-hacks-orange p-8 rounded-lg shadow-neon-orange max-w-xl mx-auto neon-border">
        <h2 className="text-hacks-neon-green text-2xl font-bold font-mono mb-6 uppercase tracking-wider flex items-center">
          <span className="w-2 h-2 bg-hacks-neon-green mr-3 animate-pulse"></span>
          Propune prețul tău
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-hacks-orange font-mono text-xs uppercase mb-2">Nume Client</label>
              <input 
                required
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-black border border-hacks-orange/50 p-3 text-white focus:outline-none focus:border-hacks-neon-green transition-colors font-mono"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-hacks-orange font-mono text-xs uppercase mb-2">Email Client</label>
              <input 
                required
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black border border-hacks-orange/50 p-3 text-white focus:outline-none focus:border-hacks-neon-green transition-colors font-mono"
                placeholder="client@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-hacks-orange font-mono text-xs uppercase mb-2">Tip Serviciu</label>
              <select 
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full bg-black border border-hacks-orange/50 p-3 text-white focus:outline-none focus:border-hacks-neon-green transition-colors font-mono"
              >
                {SERVICE_TYPES.map(st => <option key={st} value={st}>{st}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-hacks-orange font-mono text-xs uppercase mb-2">Preț Propus (RON)</label>
              <input 
                required
                type="number" 
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full bg-black border border-hacks-orange/50 p-3 text-white focus:outline-none focus:border-hacks-neon-green transition-colors font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-hacks-orange font-mono text-xs uppercase mb-2">Detalii Problemă</label>
            <textarea 
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-black border border-hacks-orange/50 p-3 text-white focus:outline-none focus:border-hacks-neon-green transition-colors font-mono"
              placeholder="Ex: Nu porneste Windows-ul..."
            />
          </div>

          <button 
            disabled={isSubmitting}
            className="w-full bg-hacks-orange hover:bg-hacks-neon-green text-black font-bold py-4 px-4 uppercase tracking-widest transition-all shadow-lg hover:shadow-neon-green disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                PROCESARE...
              </span>
            ) : 'TRIMITE CEREREA (HacksTM)'}
          </button>

          {/* System Trace Instructions */}
          <div className="mt-6 pt-6 border-t border-hacks-orange/20 space-y-3">
            <h4 className="text-hacks-orange font-mono text-[11px] font-bold uppercase tracking-wider flex items-center">
              <svg className="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              Where to see the "Sent Mail"?
            </h4>
            <p className="text-gray-500 font-mono text-[10px] leading-relaxed">
              To see the result of this automated transmission to <strong className="text-white">sversan@icloud.com</strong>, follow these steps:
            </p>
            <ul className="space-y-1.5 list-none">
              <li className="flex items-start text-[10px] font-mono text-gray-400">
                <span className="text-hacks-neon-green mr-2">01.</span>
                <span>Click <strong className="text-white">"GO TO ADMIN"</strong> at the top right of this page.</span>
              </li>
              <li className="flex items-start text-[10px] font-mono text-gray-400">
                <span className="text-hacks-neon-green mr-2">02.</span>
                <span>Select the <strong className="text-white">"DB Console"</strong> sub-navigation tab.</span>
              </li>
              <li className="flex items-start text-[10px] font-mono text-gray-400">
                <span className="text-hacks-neon-green mr-2">03.</span>
                <span>Open tab <strong className="text-white">"[04] Support Queue (SLA 2H)"</strong>.</span>
              </li>
              <li className="flex items-start text-[10px] font-mono text-gray-400">
                <span className="text-hacks-neon-green mr-2">04.</span>
                <span>Verify your request: highlighted in <strong className="text-[#F5F5DC]">beige</strong>, with live SLA tracking.</span>
              </li>
            </ul>
          </div>
          
          <p className="text-[10px] text-gray-600 font-mono text-center pt-2">
            *Oferta va fi analizată de echipa noastră sau de partenerii HacksTM.
            <br/>Locație implicită: Lugoj, RO.
          </p>
        </form>
      </div>
    </div>
  );
};

export default BidForm;
