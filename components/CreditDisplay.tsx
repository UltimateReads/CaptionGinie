import React from 'react';
import { Zap, Infinity } from 'lucide-react';
import { MONTHLY_CREDITS } from '../types';

interface CreditDisplayProps {
  credits: number;
  isUnlimited: boolean;
}

const CreditDisplay: React.FC<CreditDisplayProps> = ({ credits, isUnlimited }) => {
  // Calculate percentage for progress bar
  const percentage = Math.min(100, Math.max(0, (credits / MONTHLY_CREDITS) * 100));
  
  // Color based on credit amount
  let barColor = 'bg-neon-glow';
  let shadowColor = 'shadow-[0_0_10px_rgba(34,211,238,0.5)]';
  
  if (!isUnlimited) {
    if (credits < 10) {
      barColor = 'bg-red-500';
      shadowColor = 'shadow-[0_0_10px_rgba(239,68,68,0.5)]';
    } else if (credits < 30) {
      barColor = 'bg-yellow-500';
      shadowColor = 'shadow-[0_0_10px_rgba(234,179,8,0.5)]';
    }
  }

  return (
    <div className="w-full max-w-md mx-auto mb-6 px-4">
      <div className="bg-neutral-900/80 border border-white/10 rounded-xl p-4 backdrop-blur-sm relative overflow-hidden group">
        
        {/* Glow effect */}
        <div className="absolute top-0 left-1/4 w-1/2 h-full bg-neon-glow/5 blur-[40px] pointer-events-none"></div>

        <div className="flex justify-between items-end mb-2 relative z-10">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-lg bg-black/50 border border-white/10 ${isUnlimited ? 'text-neon-glow' : 'text-gray-300'}`}>
               <Zap className="w-4 h-4 fill-current" />
            </div>
            <span className="text-sm font-medium text-gray-300 uppercase tracking-wide">
              {isUnlimited ? 'Premium Plan' : 'Monthly Credits'}
            </span>
          </div>
          <div className="text-right">
             {isUnlimited ? (
                <div className="flex items-center gap-1 text-neon-glow font-bold text-lg drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">
                  <Infinity className="w-6 h-6" />
                  <span>Unlimited</span>
                </div>
             ) : (
                <div className={`font-mono font-bold text-lg leading-none ${credits < 10 ? 'text-red-500' : 'text-white'}`}>
                  {credits} <span className="text-xs text-gray-500 font-normal">/ {MONTHLY_CREDITS}</span>
                </div>
             )}
          </div>
        </div>

        {/* Progress Bar */}
        {!isUnlimited && (
          <div className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden relative">
             <div 
               className={`h-full rounded-full transition-all duration-1000 ease-out ${barColor} ${shadowColor}`}
               style={{ width: `${percentage}%` }}
             ></div>
          </div>
        )}
        
        {isUnlimited && (
          <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-neon-glow to-transparent opacity-50"></div>
        )}
      </div>
    </div>
  );
};

export default CreditDisplay;
