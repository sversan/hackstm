
import React, { useState } from 'react';
import Header from './components/Header';
import BidForm from './components/BidForm';
import AdminDashboard from './components/AdminDashboard';
import ReviewTicker from './components/ReviewTicker';

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleOfferCreated = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen font-sans flex flex-col">
      <Header isAdmin={isAdmin} onToggleMode={() => setIsAdmin(!isAdmin)} />
      <ReviewTicker />
      
      <main className="flex-grow container mx-auto px-6 py-12 max-w-7xl">
        {!isAdmin ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block px-3 py-1 bg-hacks-orange/10 border border-hacks-orange/40 text-hacks-orange text-xs font-mono uppercase tracking-widest rounded">
                Version 3.0 // Powered by HacksTM
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter leading-none">
                AI DRIVEN <br/>
                <span className="text-hacks-orange">TECH SERVICES</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
                Platforma numărul 1 pentru servicii IT în Lugoj. Tu propui prețul, noi rezolvăm problema.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-2 border-hacks-neon-green pl-4">
                  <div className="text-3xl font-bold text-white">24/7</div>
                  <div className="text-xs text-gray-500 font-mono uppercase">Disponibilitate</div>
                </div>
                <div className="border-l-2 border-hacks-neon-green pl-4">
                  <div className="text-3xl font-bold text-white">1H</div>
                  <div className="text-xs text-gray-500 font-mono uppercase">Timp Răspuns</div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-hacks-orange">
                  <img src="https://picsum.photos/100/100" alt="Avatar" />
                </div>
                <div>
                  <div className="text-white font-bold">Stefan @ HacksTM</div>
                  <div className="text-hacks-neon-green text-xs font-mono">Lead Engineer</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-hacks-orange/10 blur-3xl rounded-full"></div>
              <BidForm onSuccess={handleOfferCreated} />
            </div>
          </div>
        ) : (
          <AdminDashboard key={refreshKey} />
        )}
      </main>

      <footer className="border-t border-gray-900 py-8 px-6 bg-black/50">
        <div className="container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center text-gray-500 font-mono text-[10px] uppercase tracking-widest space-y-4 md:space-y-0">
          <div>&copy; 2026 HacksTM Platform Lugoj. All rights reserved.</div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-hacks-orange transition-colors">Documentation</a>
            <a href="#" className="hover:text-hacks-orange transition-colors">Privacy Protocol</a>
            <a href="#" className="hover:text-hacks-orange transition-colors">Terms of Matrix</a>
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-hacks-neon-green rounded-full mr-2 animate-pulse"></span>
            System Status: Nominal
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
