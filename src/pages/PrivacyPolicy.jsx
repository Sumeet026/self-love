import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, EyeOff, Trash2, Mail, Phone, ArrowLeft } from 'lucide-react';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen py-10 sm:py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-6 text-sm font-semibold transition-colors focus:outline-none focus:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        {/* Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-12 border border-white/40 text-slate-900 animate-fade-in">
          {/* Header */}
          <div className="flex items-center space-x-3 text-purple-700 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center">
              <ShieldCheck className="w-7 h-7 text-purple-600" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                Privacy Policy
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Last updated: October 2026 &bull; Strict Anonymity Standard
              </p>
            </div>
          </div>

          <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100 mb-8 flex items-start space-x-3">
            <Lock className="w-5 h-5 text-purple-700 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-purple-900 leading-relaxed font-medium">
              <strong>Core Privacy Guarantee:</strong> SpeakUp requires no account, no email address, no phone number, and no password. We never link your thoughts, confessions, or chat messages to your real identity.
            </p>
          </div>

          {/* Policy Sections */}
          <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
            <section aria-labelledby="collection-heading">
              <h2 id="collection-heading" className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <EyeOff className="w-5 h-5 text-purple-600" />
                <span>1. Information We Do NOT Collect</span>
              </h2>
              <p className="mb-2">
                Unlike traditional social platforms, we operate on a principle of radical data minimization:
              </p>
              <ul className="list-disc list-inside space-y-1.5 ml-2 text-slate-600">
                <li>We do not ask for your real name, birthday, gender, or contact details.</li>
                <li>We do not record or store your device's exact GPS location.</li>
                <li>We do not use tracking cookies to follow your activity across the internet.</li>
                <li>We do not sell, rent, or monetize your information with third-party advertisers.</li>
              </ul>
            </section>

            <section aria-labelledby="ephemeral-heading">
              <h2 id="ephemeral-heading" className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <Trash2 className="w-5 h-5 text-pink-600" />
                <span>2. Ephemeral Chatting &amp; Data Retention</span>
              </h2>
              <p className="mb-2">
                Our messaging systems are designed with transience in mind:
              </p>
              <ul className="list-disc list-inside space-y-1.5 ml-2 text-slate-600">
                <li><strong>Random Stranger Chats:</strong> Messages are streamed live in memory and permanently deleted as soon as either participant leaves or disconnects. No chat history is saved.</li>
                <li><strong>Private Room Chats:</strong> Temporary rooms exist only while participants are connected. Once everyone departs, the room ceases to exist.</li>
                <li><strong>Public Stories &amp; Comments:</strong> Stories posted to the feed are stored without personal identification, identified only by a randomized pseudonym (such as <em>Mysterious Soul #1234</em>).</li>
              </ul>
            </section>

            <section aria-labelledby="cookies-heading">
              <h2 id="cookies-heading" className="text-xl font-bold text-slate-900 mb-3">
                3. Cookies &amp; Local Storage
              </h2>
              <p>
                We use browser <code className="bg-slate-100 px-1.5 py-0.5 rounded text-purple-700 font-mono text-xs">localStorage</code> solely to remember your preferences (such as your cookie consent choice and UI settings). These are stored locally on your device and never transmitted to ad brokers.
              </p>
            </section>

            <section aria-labelledby="safety-heading">
              <h2 id="safety-heading" className="text-xl font-bold text-slate-900 mb-3">
                4. Safety &amp; Legal Compliance
              </h2>
              <p>
                While we champion privacy and expression, we strictly prohibit illegal content, child exploitation, credible threats of violence, and targeted harassment. We implement automated rate-limiting to protect our servers from bots, abuse, and malicious attacks.
              </p>
            </section>

            <section aria-labelledby="contact-heading" className="pt-6 border-t border-slate-200">
              <h2 id="contact-heading" className="text-xl font-bold text-slate-900 mb-3">
                5. Contact Us Regarding Privacy
              </h2>
              <p className="mb-4">
                If you have questions about how our anonymous systems operate, reach our privacy oversight team:
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="mailto:support@speakup-anonymous.com"
                  className="inline-flex items-center space-x-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-sm font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4 text-purple-600" />
                  <span>support@speakup-anonymous.com</span>
                </a>
                <a
                  href="tel:18002738255"
                  className="inline-flex items-center space-x-2 px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-xl text-sm font-semibold border border-amber-200 transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-600" />
                  <span>Helpline: 1-800-273-8255</span>
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
