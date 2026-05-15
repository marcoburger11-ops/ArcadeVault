import { useState, useEffect } from 'react';
import Header from './components/Header';
import GameCard from './components/GameCard';
import GamePlayer from './components/GamePlayer';
import gamesData from './data/games.json';
import { Trophy, Zap, Clock } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [games, setGames] = useState([]);

  useEffect(() => {
    setGames(gamesData);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-white font-sans selection:bg-[#00FF00] selection:text-black">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#151619] to-[#0A0B0D] border border-[#2A2D35] p-8 md:p-12">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <div className="absolute inset-0 bg-[#00FF00] blur-[120px] -translate-y-1/2 translate-x-1/2" />
          </div>
          
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00FF00]/10 border border-[#00FF00]/20 text-[#00FF00] text-xs font-bold tracking-widest uppercase mb-6">
              <Zap size={14} fill="currentColor" />
              Instant Play
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 leading-[0.9] tracking-tight">
              LEVEL UP YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF00] to-[#00CC00]">DOWNTIME</span>
            </h2>
            <p className="text-[#8E9299] text-lg mb-8 leading-relaxed">
              Experience the best unblocked games directly in your browser. No downloads, no lag, just pure arcade fun.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                className="px-8 py-3 bg-[#00FF00] text-black font-black rounded-xl hover:shadow-[0_0_30px_rgba(0,255,0,0.4)] transition-all cursor-pointer"
                onClick={() => setSelectedGame(games[0])}
                id="hero-play-btn"
              >
                PLAY NOW
              </button>
              <button className="px-8 py-3 bg-[#151619] text-white font-bold border border-[#2A2D35] rounded-xl hover:bg-[#2A2D35] transition-all cursor-pointer">
                BROWSE ALL
              </button>
            </div>
          </div>
        </div>

        {/* Stats/Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          <div className="bg-[#151619] border border-[#2A2D35] p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
              <Trophy size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold">50+</div>
              <div className="text-sm text-[#8E9299]">Handpicked Games</div>
            </div>
          </div>
          <div className="bg-[#151619] border border-[#2A2D35] p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Zap size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold">0ms</div>
              <div className="text-sm text-[#8E9299]">Latency Gameplay</div>
            </div>
          </div>
          <div className="bg-[#151619] border border-[#2A2D35] p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
              <Clock size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm text-[#8E9299]">Always Online</div>
            </div>
          </div>
        </div>

        {/* Games Grid */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <span className="w-2 h-8 bg-[#00FF00] rounded-full" />
              FEATURED GAMES
            </h2>
            <div className="flex gap-2">
              {['Puzzle', 'Arcade', 'Strategy'].map((cat) => (
                <button 
                  key={cat}
                  className="px-4 py-1.5 rounded-lg border border-[#2A2D35] text-xs font-bold text-[#8E9299] hover:text-white hover:border-[#8E9299] transition-all cursor-pointer"
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {games.map((game) => (
              <GameCard 
                key={game.id} 
                game={game} 
                onSelect={(game) => setSelectedGame(game)} 
              />
            ))}
          </div>
        </div>

        {/* Footer info */}
        <footer className="mt-20 pt-8 border-t border-[#2A2D35] text-center text-[#8E9299]">
          <p className="text-sm italic font-serif opacity-50 mb-4">"The browser is your console."</p>
          <div className="flex justify-center gap-6 text-xs font-mono uppercase tracking-widest mb-12">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-[10px] opacity-30">&copy; 2026 ARCADE VAULT. ALL RIGHTS RESERVED.</p>
        </footer>
      </main>
      
      <AnimatePresence>
        {selectedGame && (
          <GamePlayer 
            game={selectedGame} 
            onClose={() => setSelectedGame(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
