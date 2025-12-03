import React from 'react';
import { Loader2, Sparkles } from 'lucide-react';

const LoadingState: React.FC = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center py-12 gap-6">
      <div className="relative">
         <div className="absolute inset-0 bg-neon-glow blur-xl opacity-20 animate-pulse"></div>
         <Loader2 className="w-12 h-12 text-neon-glow animate-spin relative z-10" />
      </div>
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
            <h3 className="text-xl font-semibold text-white animate-pulse">Generating Magic...</h3>
            <Sparkles className="w-5 h-5 text-yellow-400 animate-bounce" />
        </div>
        <p className="text-gray-400 text-sm max-w-xs mx-auto">
          Analysing pixels, extracting vibes, and crafting the perfect words for you.
        </p>
      </div>
      
      {/* Visual placeholder bars pulsing */}
      <div className="w-full max-w-md space-y-3 mt-4 opacity-50">
        <div className="h-4 bg-neutral-800 rounded w-3/4 mx-auto animate-pulse-fast"></div>
        <div className="h-4 bg-neutral-800 rounded w-1/2 mx-auto animate-pulse-fast delay-75"></div>
        <div className="h-4 bg-neutral-800 rounded w-5/6 mx-auto animate-pulse-fast delay-150"></div>
      </div>
    </div>
  );
};

export default LoadingState;