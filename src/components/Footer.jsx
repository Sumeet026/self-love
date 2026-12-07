import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone, Mail, ShieldCheck, Heart, X, BookOpen, Users, AlertTriangle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [activeModal, setActiveModal] = useState(null); // 'guidelines' | 'privacy' | null

  return (
    <>
      <footer className="mt-auto bg-slate-900/80 backdrop-blur-md border-t border-white/10 text-white/80 py-10 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand Column */}
            <div className="space-y-3">
              <Link
                to="/"
                className="inline-flex items-center space-x-2 text-white hover:text-purple-300 transition-colors group focus:outline-none focus:ring-2 focus:ring-purple-400 rounded-lg p-1"
                aria-label="SpeakUp Home"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <span className="text-xl font-extrabold tracking-tight text-white">SpeakUp</span>
              </Link>
              <p className="text-sm text-white/70 leading-relaxed">
                A safe, judgment-free sanctuary to unburden your thoughts, share untold stories, and connect with empathetic souls anonymously.
              </p>
              <div className="flex items-center space-x-2 text-xs text-yellow-300/90 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Zero signup. No IP tracking. 100% Free.</span>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="space-y-3">
              <h3 className="text-white font-bold text-sm tracking-wider uppercase">
                Explore
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <Link
                    to="/"
                    className="hover:text-white transition-colors flex items-center space-x-2 py-1"
                  >
                    <span>Home Page</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/stories"
                    className="hover:text-white transition-colors flex items-center space-x-2 py-1"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
                    <span>Anonymous Stories</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/random-chat"
                    className="hover:text-white transition-colors flex items-center space-x-2 py-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-pink-400" aria-hidden="true" />
                    <span>Random Stranger Chat</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/private-room"
                    className="hover:text-white transition-colors flex items-center space-x-2 py-1"
                  >
                    <Users className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Private Room Chat</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="hover:text-white transition-colors flex items-center space-x-2 py-1 text-purple-300"
                  >
                    <span>About &amp; Mission</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Safety & Legal */}
            <div className="space-y-3">
              <h3 className="text-white font-bold text-sm tracking-wider uppercase">
                Trust &amp; Legal
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <Link
                    to="/privacy"
                    className="hover:text-white transition-colors flex items-center space-x-1.5 py-1"
                  >
                    <span>Privacy Policy</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="hover:text-white transition-colors flex items-center space-x-1.5 py-1"
                  >
                    <span>Terms &amp; Conditions</span>
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => setActiveModal('guidelines')}
                    className="hover:text-white text-left transition-colors py-1 flex items-center space-x-1.5 focus:outline-none focus:underline"
                  >
                    <span>Community Guidelines</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      localStorage.removeItem('speakup_cookie_consent');
                      window.location.reload();
                    }}
                    className="hover:text-white text-left transition-colors py-1 flex items-center space-x-1.5 text-xs text-slate-400 hover:text-slate-200"
                  >
                    <span>Reset Cookie Choices</span>
                  </button>
                </li>
              </ul>
              <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-500/30 text-xs text-purple-200 leading-relaxed">
                <span className="font-semibold block mb-0.5 text-purple-100">Confidential Crisis Help:</span>
                If you are struggling with severe emotional distress, please reach out to free 24/7 hotlines.
              </div>
            </div>

            {/* Clickable Contact Column */}
            <div className="space-y-3">
              <h3 className="text-white font-bold text-sm tracking-wider uppercase">
                Contact &amp; Support
              </h3>
              <div className="space-y-2.5 text-sm">
                {/* Clickable Phone Number */}
                <div>
                  <span className="text-xs text-white/50 block mb-0.5">24/7 Anonymous Crisis Support:</span>
                  <a
                    href="tel:18002738255"
                    className="group inline-flex items-center space-x-2 text-yellow-300 hover:text-yellow-200 font-semibold transition-colors py-1 focus:outline-none focus:ring-1 focus:ring-yellow-300 rounded"
                    title="Call Crisis Lifeline (1-800-273-8255)"
                  >
                    <Phone className="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <span>1-800-273-8255</span>
                  </a>
                </div>

                {/* Clickable Email */}
                <div>
                  <span className="text-xs text-white/50 block mb-0.5">Feedback &amp; Inquiries:</span>
                  <a
                    href="mailto:support@speakup-anonymous.com"
                    className="group inline-flex items-center space-x-2 text-cyan-300 hover:text-cyan-200 font-medium transition-colors py-1 break-all focus:outline-none focus:ring-1 focus:ring-cyan-300 rounded"
                    title="Send Email to SpeakUp Support"
                  >
                    <Mail className="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <span>support@speakup-anonymous.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar with Dynamic Copyright */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-4 text-center sm:text-left">
            <p>
              &copy; {currentYear} SpeakUp. All rights reserved. Made for kind and honest human connection.
            </p>
            <div className="flex items-center space-x-1 text-white/50">
              <span>Always confidential</span>
              <span>&bull;</span>
              <span>Encrypted in transit</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Community Guidelines Modal */}
      {activeModal === 'guidelines' && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setActiveModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl text-gray-800 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-2 text-purple-600 mb-4">
              <ShieldCheck className="w-6 h-6" />
              <h2 className="text-2xl font-bold">Community Guidelines</h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-gray-600">
              <p>
                SpeakUp is designed to be a safe, compassionate space where anyone can express their authentic self without fear. To protect all participants, please adhere to these rules:
              </p>
              <div className="p-3 bg-purple-50 rounded-xl space-y-2 border border-purple-100">
                <p className="font-semibold text-purple-900">1. Be Kind &amp; Respectful</p>
                <p className="text-gray-700">Treat fellow anonymous peers with empathy. Everyone is carrying silent battles.</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-xl space-y-2 border border-purple-100">
                <p className="font-semibold text-purple-900">2. Zero Tolerance for Hate &amp; Bullying</p>
                <p className="text-gray-700">Harassment, hate speech, threats, racism, and discriminatory slurs are strictly prohibited.</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-xl space-y-2 border border-purple-100">
                <p className="font-semibold text-purple-900">3. Protect Personal Information</p>
                <p className="text-gray-700">Never share phone numbers, addresses, social media handles, or passwords in public stories or chats.</p>
              </div>
              <div className="p-3 bg-amber-50 rounded-xl space-y-2 border border-amber-200">
                <p className="font-semibold text-amber-900 flex items-center space-x-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>4. Mental Health Support</span>
                </p>
                <p className="text-gray-700">
                  SpeakUp is a peer-to-peer sharing platform, not a replacement for professional clinical care. If you are struggling, please call <a href="tel:18002738255" className="font-bold underline text-amber-900">1-800-273-8255</a>.
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveModal(null)}
              className="mt-6 w-full py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition-colors"
            >
              I Understand &amp; Agree
            </button>
          </div>
        </div>
      )}

      {/* Privacy Pledge Modal */}
      {activeModal === 'privacy' && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setActiveModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl text-gray-800 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-2 text-pink-600 mb-4">
              <Heart className="w-6 h-6" />
              <h2 className="text-2xl font-bold">Our Anonymity Pledge</h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-gray-600">
              <p>
                Your privacy is not just a setting—it is the foundation of SpeakUp. Here is what we promise:
              </p>
              <ul className="space-y-3 list-disc list-inside">
                <li><strong className="text-gray-800">No Account Required:</strong> You never need to supply an email, phone number, name, or password.</li>
                <li><strong className="text-gray-800">Ephemeral Random Chat:</strong> Random 1-on-1 chats are temporary and wiped as soon as either user ends the conversation.</li>
                <li><strong className="text-gray-800">Pseudonymous Identification:</strong> Stories and comments are tagged only with randomized fictional codenames.</li>
                <li><strong className="text-gray-800">No Ad-Tracking:</strong> We do not track you across the web, nor do we sell user data to advertisers.</li>
              </ul>
              <p className="text-xs text-gray-500 pt-2 border-t">
                Questions or concerns? Reach our privacy team at <a href="mailto:support@speakup-anonymous.com" className="text-purple-600 underline">support@speakup-anonymous.com</a>.
              </p>
            </div>
            <button
              onClick={() => setActiveModal(null)}
              className="mt-6 w-full py-3 bg-pink-600 text-white font-semibold rounded-xl hover:bg-pink-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
