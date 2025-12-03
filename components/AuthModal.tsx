import React, { useEffect, useState } from 'react';
import { Lock, AlertCircle } from 'lucide-react';
import { initializeGoogleAuth, loginWithGoogle, storeUser } from '../services/authService';
import { User, GOOGLE_CLIENT_ID } from '../types';

interface AuthModalProps {
  onLogin: (user: User) => void;
  isLoading: boolean;
}

const AuthModal: React.FC<AuthModalProps> = ({ onLogin, isLoading: externalLoading }) => {
  const [internalLoading, setInternalLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Check if client ID is set
    if (GOOGLE_CLIENT_ID === "YOUR_GOOGLE_CLIENT_ID_HERE") {
        setError("Missing Google Client ID. Please update types.ts.");
        return;
    }

    // Wait for Google Script to load
    const checkGoogleScript = setInterval(() => {
      if (window.google && window.google.accounts) {
        clearInterval(checkGoogleScript);
        initializeGoogleAuth(
            (user) => {
                storeUser(user);
                onLogin(user);
                setInternalLoading(false);
            },
            (err) => {
                console.error("Auth Error:", err);
                setError("Login failed. Please try again.");
                setInternalLoading(false);
            }
        );
        setIsReady(true);
      }
    }, 100);

    return () => clearInterval(checkGoogleScript);
  }, [onLogin]);

  const handleGoogleClick = () => {
    if (error && error.includes("Missing Google Client ID")) {
        alert("You need to add a Google Client ID in types.ts for this to work.");
        return;
    }
    
    if (!isReady) {
        // Fallback for slow script load
        return;
    }

    setInternalLoading(true);
    setError(null);
    try {
        loginWithGoogle();
    } catch (e) {
        setError("Failed to start login.");
        setInternalLoading(false);
    }
  };

  const isLoading = externalLoading || internalLoading;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm"></div>

      {/* Modal Card */}
      <div className="relative bg-neutral-900 border border-white/10 w-full max-w-md rounded-3xl p-8 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-neon-glow/20 blur-[60px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="p-4 bg-black/50 border border-neon-glow/30 rounded-2xl mb-6 shadow-neon/20 shadow-lg">
             <Lock className="w-8 h-8 text-neon-glow" />
          </div>

          <h2 className="text-2xl font-bold text-white mb-2">Welcome to Caption Genie</h2>
          <p className="text-gray-400 mb-8 text-sm leading-relaxed">
            Sign in with Google to save your history and manage your monthly creation credits.
          </p>

          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-200 text-sm text-left w-full">
               <AlertCircle className="w-4 h-4 shrink-0" />
               <span>{error}</span>
            </div>
          )}

          <div className="w-full space-y-3">
            <button
              onClick={handleGoogleClick}
              disabled={isLoading || (!isReady && !error)}
              className="w-full group relative flex items-center justify-center gap-3 bg-white text-black font-medium py-3.5 px-6 rounded-xl transition-all hover:bg-gray-100 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
               {isLoading ? (
                 <span className="flex items-center gap-2 animate-pulse">
                    <span className="w-2 h-2 bg-black rounded-full animate-bounce"></span>
                    Signing in...
                 </span>
               ) : (
                 <>
                   <img src="https://www.google.com/favicon.ico" alt="G" className="w-5 h-5" />
                   <span>Sign in with Google</span>
                 </>
               )}
            </button>
          </div>

          <p className="mt-8 text-xs text-neutral-500 max-w-xs mx-auto">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;