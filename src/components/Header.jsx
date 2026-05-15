import { Gamepad2, Search } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#0A0B0D]/80 backdrop-blur-md border-b border-[#2A2D35]">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[#00FF00]">
          <Gamepad2 size={28} className="drop-shadow-[0_0_8px_rgba(0,255,0,0.5)]" />
          <h1 className="text-xl font-black tracking-tighter text-white">ARCADE<span className="text-[#00FF00]">VAULT</span></h1>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-[#00FF00] hover:text-[#00FF00]/80 transition-colors">ALL GAMES</a>
          <a href="#" className="text-sm font-medium text-[#8E9299] hover:text-white transition-colors">POPULAR</a>
          <a href="#" className="text-sm font-medium text-[#8E9299] hover:text-white transition-colors">NEW</a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="relative group hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8E9299] group-focus-within:text-[#00FF00] transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search games..." 
              className="bg-[#151619] border border-[#2A2D35] rounded-full py-1.5 pl-10 pr-4 text-sm text-white placeholder-[#8E9299] focus:outline-none focus:border-[#00FF00] focus:ring-1 focus:ring-[#00FF00]/20 w-48 md:w-64 transition-all"
              id="search-input"
            />
          </div>
          <button className="md:hidden text-white p-2">
            <Search size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
