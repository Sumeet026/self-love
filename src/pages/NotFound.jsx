import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, BookOpen, MessageCircle, HelpCircle } from 'lucide-react';

const NotFound = () => {
  useEffect(() => {
    document.title = '404 - Page Not Found — SpeakUp';
  }, []);

  return (
    <main className="min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full text-center animate-fade-in bg-white/10 backdrop-blur-xl border border-white/20 p-8 sm:p-12 rounded-3xl shadow-2xl text-white">
        <div className="relative inline-block mb-6">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center mx-auto shadow-xl transform rotate-6">
            <HelpCircle className="w-12 h-12 text-white" />
          </div>
          <div className="absolute inset-0 blur-2xl bg-purple-400/40 rounded-full" />
        </div>

        <h1 className="text-6xl sm:text-7xl font-extrabold tracking-tight mb-3">404</h1>
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">
          This Whisper Has Vanished
        </h2>
        <p className="text-white/80 text-base sm:text-lg mb-8 leading-relaxed max-w-md mx-auto">
          The page or secret conversation you are seeking doesn't exist, was deleted, or took an unexpected detour into the void.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link
            to="/"
            className="flex items-center justify-center space-x-2 px-5 py-3.5 bg-white text-purple-700 font-bold rounded-2xl hover:bg-yellow-300 hover:text-purple-900 transition-all shadow-lg transform hover:-translate-y-0.5"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <Link
            to="/stories"
            className="flex items-center justify-center space-x-2 px-5 py-3.5 bg-purple-600/80 text-white font-semibold rounded-2xl hover:bg-purple-600 transition-all border border-purple-400/30 shadow-lg transform hover:-translate-y-0.5"
          >
            <BookOpen className="w-4 h-4" />
            <span>Stories</span>
          </Link>
          <Link
            to="/random-chat"
            className="flex items-center justify-center space-x-2 px-5 py-3.5 bg-pink-600/80 text-white font-semibold rounded-2xl hover:bg-pink-600 transition-all border border-pink-400/30 shadow-lg transform hover:-translate-y-0.5"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat</span>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
