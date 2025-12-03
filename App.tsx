import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import CaptionCard from './components/CaptionCard';
import LoadingState from './components/LoadingState';
import AuthModal from './components/AuthModal';
import CreditDisplay from './components/CreditDisplay';
import { Captions, User, CREDITS_PER_GEN } from './types';
import { generateCaptions } from './services/geminiService';
import { getStoredUser, clearUser } from './services/authService';
import { getCredits, deductCredits, isUnlimitedUser } from './services/creditService';
import { RefreshCw, Zap, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  // Auth State
  const [user, setUser] = useState<User | null>(null);

  // App State
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [captions, setCaptions] = useState<Captions | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showCreditWarning, setShowCreditWarning] = useState(false);
  
  // Credit State
  const [credits, setCredits] = useState(0);
  const [isUnlimited, setIsUnlimited] = useState(false);

  // Initialize User & Credits on Mount
  useEffect(() => {
    const storedUser = getStoredUser();
    if (storedUser) {
      handleUserLogin(storedUser);
    }
  }, []);

  const handleUserLogin = (userData: User) => {
    setUser(userData);
    const userCredits = getCredits(userData.email);
    const unlimited = isUnlimitedUser(userData.email);
    setCredits(userCredits);
    setIsUnlimited(unlimited);
  };

  const login = (userData: User) => {
    handleUserLogin(userData);
  };

  const logout = () => {
    clearUser();
    setUser(null);
    setSelectedImage(null);
    setCaptions(null);
  };

  const handleImageSelect = (file: File | null) => {
    setSelectedImage(file);
    setCaptions(null);
    setError(null);
    setShowCreditWarning(false);
  };

  const handleGenerate = async () => {
    if (!selectedImage || !user) return;

    // Check credits
    if (!isUnlimited && credits < CREDITS_PER_GEN) {
      setShowCreditWarning(true);
      return;
    }

    setLoading(true);
    setError(null);
    setCaptions(null);
    setShowCreditWarning(false);

    try {
      const result = await generateCaptions(selectedImage);
      
      // Deduct credits on success
      const success = deductCredits(user.email, CREDITS_PER_GEN);
      if (success) {
        setCredits(getCredits(user.email)); // Refresh local state
        setCaptions(result);
      } else {
        // Fallback safety if deduction failed unexpectedly
        setError("Transaction failed. Please refresh.");
      }
    } catch (err) {
      setError("Failed to generate captions. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    if (selectedImage && !captions && !loading && !error && !showCreditWarning) {
       handleGenerate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedImage]);

  const handleRegenerate = () => {
    handleGenerate();
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-black">
        <Header user={null} onLogout={() => {}} />
        <AuthModal onLogin={login} isLoading={false} />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-12 flex flex-col bg-black text-slate-100">
      <Header user={user} onLogout={logout} />

      <main className="flex-grow container mx-auto px-4 pt-6 max-w-4xl">
        
        {/* Credit Display */}
        <CreditDisplay credits={credits} isUnlimited={isUnlimited} />

        {/* Credit Warning Modal/Banner */}
        {showCreditWarning && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
             <div className="bg-neutral-900 border border-red-500/30 rounded-2xl p-6 max-w-sm w-full text-center shadow-[0_0_30px_rgba(239,68,68,0.2)]">
                <div className="bg-red-500/10 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center mb-4">
                  <AlertCircle className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Out of Credits!</h3>
                <p className="text-gray-400 mb-6">
                  You've used all your credits for this month. Your balance will reset to {100} credits on the 1st of next month.
                </p>
                <button 
                  onClick={() => setShowCreditWarning(false)}
                  className="w-full py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-medium transition-colors"
                >
                  Okay, I'll wait
                </button>
             </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-200 text-center text-sm max-w-2xl mx-auto flex flex-col items-center">
            <span>{error}</span>
            <button 
              onClick={handleRegenerate}
              className="mt-2 text-white underline hover:text-red-100 text-xs uppercase tracking-wider font-semibold"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Upload Area */}
        <div className="max-w-2xl mx-auto">
            <ImageUploader 
              selectedImage={selectedImage} 
              onImageSelect={handleImageSelect}
              isLoading={loading}
            />
        </div>

        {/* Actions - Only show if image selected and not loading (or if results exist) */}
        {selectedImage && !loading && captions && (
          <div className="flex flex-col items-center gap-2 mb-10">
            <button
              onClick={handleRegenerate}
              disabled={!isUnlimited && credits < CREDITS_PER_GEN}
              className="
                group flex items-center gap-2 px-6 py-3 
                bg-neon-dark border border-neon-glow/50 text-neon-glow 
                rounded-full font-medium transition-all duration-300
                hover:bg-neon-glow hover:text-black hover:shadow-neon
                disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-neon-dark disabled:hover:text-neon-glow disabled:hover:shadow-none
              "
            >
              <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              Regenerate 
              {!isUnlimited && <span className="text-xs opacity-70 ml-1">(-{CREDITS_PER_GEN} credits)</span>}
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading && <LoadingState />}

        {/* Results Grid */}
        {captions && !loading && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center gap-2 px-2 border-b border-white/5 pb-4">
                <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <h2 className="text-xl font-bold text-white">Your Captions</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                <CaptionCard type="fun" text={captions.fun} />
                <CaptionCard type="instagram" text={captions.instagram} />
                <CaptionCard type="whatsapp" text={captions.whatsapp} />
                <CaptionCard type="facebook" text={captions.facebook} />
                <CaptionCard type="linkedin" text={captions.linkedin} />
            </div>
          </div>
        )}
      </main>

       {/* Footer */}
       <footer className="py-6 text-center text-gray-600 text-xs">
         <p>Powered by Google Gemini • Caption Genie © {new Date().getFullYear()}</p>
      </footer>
      
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;