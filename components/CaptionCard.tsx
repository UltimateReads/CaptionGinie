import React, { useState } from 'react';
import { Copy, Check, Share2, Instagram, Facebook, Linkedin, MessageCircle, Smile } from 'lucide-react';

interface CaptionCardProps {
  type: 'instagram' | 'whatsapp' | 'facebook' | 'linkedin' | 'fun';
  text: string;
}

const CaptionCard: React.FC<CaptionCardProps> = ({ type, text }) => {
  const [copied, setCopied] = useState(false);

  const getIcon = () => {
    switch (type) {
      case 'instagram': return <Instagram className="w-5 h-5 text-pink-500" />;
      case 'whatsapp': return <MessageCircle className="w-5 h-5 text-green-500" />;
      case 'facebook': return <Facebook className="w-5 h-5 text-blue-500" />;
      case 'linkedin': return <Linkedin className="w-5 h-5 text-blue-400" />;
      case 'fun': return <Smile className="w-5 h-5 text-yellow-400" />;
    }
  };

  const getLabel = () => {
    switch (type) {
      case 'instagram': return 'Instagram';
      case 'whatsapp': return 'WhatsApp';
      case 'facebook': return 'Facebook';
      case 'linkedin': return 'LinkedIn';
      case 'fun': return 'Just for Fun';
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Caption for ${getLabel()}`,
          text: text,
        });
      } catch (err) {
        console.error('Error sharing', err);
      }
    } else {
        // Fallback to copy if share not supported
        handleCopy();
    }
  };

  return (
    <div 
      onClick={handleCopy}
      className="
        group relative aspect-square flex flex-col 
        bg-neon-card border border-white/10 rounded-2xl p-4 
        hover:border-neon-glow/50 hover:bg-neutral-900/80 hover:shadow-neon/20
        transition-all duration-200 shadow-lg cursor-pointer overflow-hidden
      "
    >
      {/* Copied Overlay */}
      {copied && (
         <div className="absolute inset-0 bg-neon-dark/80 backdrop-blur-sm flex items-center justify-center z-20 animate-in fade-in duration-200">
            <div className="flex flex-col items-center gap-2">
              <div className="bg-neon-glow/20 text-neon-glow p-3 rounded-full border border-neon-glow/50 shadow-neon">
                <Check className="w-8 h-8" />
              </div>
              <span className="text-white font-semibold tracking-wide">Copied!</span>
            </div>
         </div>
       )}

      <div className="flex items-center justify-between mb-3 shrink-0">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-neutral-900 border border-white/5 shadow-inner group-hover:scale-105 transition-transform">
            {getIcon()}
          </div>
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">{getLabel()}</span>
        </div>
        <button
          onClick={handleShare}
          className="p-2 text-gray-500 hover:text-white hover:bg-white/10 rounded-lg transition-colors z-10"
          title="Share"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-grow overflow-y-auto pr-1 custom-scrollbar">
        <p className="text-gray-200 text-sm leading-relaxed whitespace-pre-line font-light">
          {text}
        </p>
      </div>
      
      <div className="mt-3 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-500 uppercase tracking-widest shrink-0 opacity-50 group-hover:opacity-100 transition-opacity">
        <span>Tap to copy</span>
        <Copy className="w-3 h-3" />
      </div>
    </div>
  );
};

export default CaptionCard;