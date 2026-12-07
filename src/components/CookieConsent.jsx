import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Cookie, X } from 'lucide-react';

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const savedConsent = localStorage.getItem('speakup_cookie_consent');
    if (!savedConsent) {
      // Small timeout so it slides in smoothly after initial paint
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('speakup_cookie_consent', JSON.stringify({ essential: true, analytics: true, date: new Date().toISOString() }));
    setIsVisible(false);
  };

  const handleEssentialOnly = () => {
    localStorage.setItem('speakup_cookie_consent', JSON.stringify({ essential: true, analytics: false, date: new Date().toISOString() }));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Cookie and Privacy Consent Banner"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-[110] animate-toast"
    >
      <div className="bg-slate-900/95 backdrop-blur-xl border border-white/20 p-5 rounded-3xl shadow-2xl text-white">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center space-x-2 text-purple-300">
            <div className="p-2 rounded-xl bg-purple-500/20 border border-purple-400/30">
              <Cookie className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="font-bold text-base text-white">Your Privacy Matters</h3>
          </div>
          <button
            onClick={handleEssentialOnly}
            className="p-1 text-white/50 hover:text-white rounded-lg transition-colors"
            aria-label="Dismiss banner with essential only"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-4">
          SpeakUp is completely anonymous. We never use ad-tracking or cross-site cookies. We only use minimal local storage for core features and anonymous usage statistics.{' '}
          <Link to="/privacy" className="text-purple-300 underline hover:text-purple-200">
            Read our Privacy Policy
          </Link>
          .
        </p>

        <div className="flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            onClick={handleAcceptAll}
            className="flex-1 py-2.5 px-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95 text-center"
          >
            Accept All
          </button>
          <button
            type="button"
            onClick={handleEssentialOnly}
            className="flex-1 py-2.5 px-4 bg-white/10 hover:bg-white/20 text-white/90 rounded-xl text-xs sm:text-sm font-semibold border border-white/20 transition-all text-center"
          >
            Essential Only
          </button>
        </div>
      </div>
    </aside>
  );
};

export default CookieConsent;
