import { Play } from 'lucide-react';
import { motion } from 'motion/react';

export default function GameCard({ game, onSelect }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative bg-[#151619] border border-[#2A2D35] rounded-xl overflow-hidden hover:border-[#00FF00]/50 transition-all duration-300"
      id={`game-card-${game.id}`}
    >
      <div className="aspect-square overflow-hidden">
        <img
          src={game.thumbnail}
          alt={game.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-transparent to-transparent opacity-60" />
      </div>

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
        <button
          onClick={() => onSelect(game)}
          className="px-6 py-2 bg-[#00FF00] text-black font-bold rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-[0_0_20px_rgba(0,255,0,0.3)] hover:shadow-[0_0_30px_rgba(0,255,0,0.5)] cursor-pointer"
          id={`play-btn-${game.id}`}
        >
          <Play size={18} fill="currentColor" />
          PLAY NOW
        </button>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-white text-lg tracking-tight group-hover:text-[#00FF00] transition-colors">
            {game.title}
          </h3>
          <span className="text-[10px] font-mono px-2 py-0.5 bg-[#2A2D35] text-[#8E9299] rounded uppercase tracking-wider">
            {game.category}
          </span>
        </div>
        <p className="text-sm text-[#8E9299] line-clamp-2 leading-relaxed">
          {game.description}
        </p>
      </div>
    </motion.div>
  );
}
