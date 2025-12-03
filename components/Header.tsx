import React from 'react';
import { Sparkles, LogOut } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="py-4 px-4 flex justify-between items-center sticky top-0 z-50 bg-neon-dark/90 backdrop-blur-md border-b border-white/5">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-neon-glow animate-pulse" />
        <h1 className="text-xl md:text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent hidden sm:block">
          Caption <span className="text-neon-glow drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">Genie</span>
        </h1>
        <h1 className="text-xl font-bold text-white sm:hidden">
          C<span className="text-neon-glow">G</span>
        </h1>
      </div>

      {/* User Profile */}
      {user && (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 bg-neutral-900/80 pr-4 pl-1.5 py-1.5 rounded-full border border-white/10 shadow-lg">
            <img 
              src={user.picture} 
              alt={user.name} 
              className="w-8 h-8 rounded-full border border-neon-glow/30"
            />
            <div className="flex flex-col">
              <span className="text-xs font-medium text-white max-w-[100px] truncate leading-tight">
                {user.name}
              </span>
              <span className="text-[10px] text-gray-400 max-w-[100px] truncate leading-tight">
                {user.email}
              </span>
            </div>
          </div>
          
          <button 
            onClick={onLogout}
            className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
