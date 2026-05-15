import { X, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';

export default function GamePlayer({ game, onClose }) {
  const refreshGame = () => {
    const iframe = document.getElementById('game-iframe');
    if (iframe) {
      iframe.src = iframe.src;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#0A0B0D]/95 backdrop-blur-xl flex flex-col pt-16"
      id="game-player"
    >
      <div className="absolute top-0 left-0 right-0 h-16 border-b border-[#2A2D35] flex items-center justify-between px-6 bg-[#0A0B0D]">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold text-white tracking-tight">{game.title}</h2>
          <span className="text-xs font-mono px-2 py-1 bg-[#2A2D35] text-[#00FF00] rounded uppercase tracking-wider">
            Now Playing
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={refreshGame}
            className="p-2 text-[#8E9299] hover:text-white hover:bg-[#2A2D35] rounded-lg transition-colors cursor-pointer"
            title="Refresh game"
            id="refresh-game-btn"
          >
            <RotateCcw size={20} />
          </button>
          <button
            onClick={onClose}
            className="p-2 text-[#8E9299] hover:text-white hover:bg-red-500/20 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
            id="close-player-btn"
          >
            <X size={24} />
          </button>
        </div>
      </div>

      <div className="flex-1 w-full max-w-5xl mx-auto p-4 md:p-8 flex items-center justify-center">
        <div className="w-full h-full bg-black rounded-2xl overflow-hidden shadow-2xl border border-[#2A2D35] relative">
          <iframe
            id="game-iframe"
            src={game.iframeUrl}
            className="w-full h-full border-none"
            title={game.title}
            allowFullScreen
          />
        </div>
      </div>

      <div className="h-16 border-t border-[#2A2D35] flex items-center justify-center bg-[#0A0B0D]">
        <p className="text-[#8E9299] text-sm">
          Press <kbd className="bg-[#2A2D35] px-1.5 py-0.5 rounded text-white text-xs">Esc</kbd> to exit fullscreen
        </p>
      </div>
    </motion.div>
  );
}
