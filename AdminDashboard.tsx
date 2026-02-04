
import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Offer, ServiceStatus } from '../types';
import DatabaseViewer from './DatabaseViewer';

const AdminDashboard: React.FC = () => {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'bids' | 'database'>('bids');
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [lastUpdatedId, setLastUpdatedId] = useState<string | null>(null);

  const fetchOffers = async () => {
    try {
      const data = await api.getOffers();
      setOffers(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
    const interval = setInterval(fetchOffers, 5000); // Polling simulation
    return () => clearInterval(interval);
  }, []);

  const handleStatusUpdate = async (id: string, status: ServiceStatus) => {
    setProcessingId(`${id}-${status}`);
    try {
      await api.updateOfferStatus(id, status);
      await api.logAuditAction(id, `STATUS_UPDATE_${status.toUpperCase()}`);
      setLastUpdatedId(id);
      await fetchOffers();
      // Keep the "flash" effect active for 2 seconds
      setTimeout(() => setLastUpdatedId(null), 2000);
    } catch (e) {
      alert("Error updating status");
    } finally {
      setProcessingId(null);
    }
  };

  if (loading && offers.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-hacks-orange animate-pulse font-mono">INITIALIZING SYSTEM...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <h2 className="text-2xl font-bold font-mono text-white flex items-center">
            <span className="text-hacks-orange mr-2">&gt;</span> ADMIN_HUB
          </h2>
          <nav className="flex bg-gray-900 p-1 rounded-lg border border-gray-800">
            <button 
              onClick={() => setView('bids')}
              className={`px-4 py-1.5 rounded text-xs font-mono uppercase transition-all ${view === 'bids' ? 'bg-hacks-orange text-black' : 'text-gray-500 hover:text-white'}`}
            >
              Live Bids
            </button>
            <button 
              onClick={() => setView('database')}
              className={`px-4 py-1.5 rounded text-xs font-mono uppercase transition-all ${view === 'database' ? 'bg-hacks-orange text-black' : 'text-gray-500 hover:text-white'}`}
            >
              DB Console
            </button>
          </nav>
        </div>
        <span className="bg-hacks-orange/20 text-hacks-orange px-3 py-1 text-xs font-mono rounded-full border border-hacks-orange/40">
          SYSTEM_STABLE // {offers.length} RECORDS
        </span>
      </div>

      {view === 'bids' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.length === 0 ? (
            <div className="col-span-full border border-dashed border-gray-700 p-20 text-center rounded-lg">
              <p className="text-gray-500 font-mono">NO INCOMING TRANSMISSIONS</p>
            </div>
          ) : (
            offers.map(offer => (
              <div 
                key={offer.id} 
                className={`bg-gray-900/50 backdrop-blur-sm border p-5 rounded-lg transition-all duration-700 ${
                  offer.status === ServiceStatus.ACCEPTED ? 'border-hacks-neon-green shadow-neon-green' :
                  offer.status === ServiceStatus.REJECTED ? 'border-hacks-neon-red shadow-neon-red' :
                  'border-gray-700'
                } ${
                  lastUpdatedId === offer.id 
                    ? (offer.status === ServiceStatus.ACCEPTED ? 'status-flash-accepted' : 'status-flash-rejected') 
                    : ''
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] text-gray-500 font-mono">PK: {offer.id.toUpperCase()}</span>
                  <span className={`text-xs font-mono px-2 py-1 rounded transition-colors duration-500 ${
                    offer.status === ServiceStatus.ACCEPTED ? 'bg-hacks-neon-green text-black' :
                    offer.status === ServiceStatus.REJECTED ? 'bg-hacks-neon-red text-white' :
                    'bg-hacks-orange text-black'
                  }`}>
                    {offer.status.toUpperCase()}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1">{offer.clientName}</h3>
                <div className="text-xs text-hacks-orange/70 font-mono truncate mb-3">{offer.clientEmail}</div>
                <p className="text-hacks-neon-green font-mono text-xl mb-4">{offer.proposedPrice} RON</p>
                
                <div className="space-y-2 mb-6">
                  <div className="flex text-xs">
                    <span className="text-gray-500 w-24">SERVICE:</span>
                    <span className="text-white">{offer.serviceType}</span>
                  </div>
                  <div className="flex text-xs">
                    <span className="text-gray-500 w-24">DESC:</span>
                    <span className="text-gray-300 italic truncate max-w-[150px]">{offer.description || 'No notes provided.'}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    disabled={!!processingId}
                    onClick={() => handleStatusUpdate(offer.id, ServiceStatus.ACCEPTED)}
                    className="flex-1 bg-hacks-neon-green/10 border border-hacks-neon-green text-hacks-neon-green py-2 rounded font-mono text-[10px] hover:bg-hacks-neon-green hover:text-black transition-all disabled:opacity-50 flex items-center justify-center"
                  >
                    {processingId === `${offer.id}-${ServiceStatus.ACCEPTED}` ? (
                       <svg className="animate-spin h-3 w-3 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                       </svg>
                    ) : 'ACCEPT'}
                  </button>
                  <button 
                    disabled={!!processingId}
                    onClick={() => handleStatusUpdate(offer.id, ServiceStatus.REJECTED)}
                    className="flex-1 bg-hacks-neon-red/10 border border-hacks-neon-red text-hacks-neon-red py-2 rounded font-mono text-[10px] hover:bg-hacks-neon-red hover:text-white transition-all disabled:opacity-50 flex items-center justify-center"
                  >
                    {processingId === `${offer.id}-${ServiceStatus.REJECTED}` ? (
                       <svg className="animate-spin h-3 w-3 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                       </svg>
                    ) : 'REJECT'}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <DatabaseViewer />
      )}
    </div>
  );
};

export default AdminDashboard;
