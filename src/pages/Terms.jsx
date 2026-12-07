import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, AlertTriangle, CheckCircle, Ban, Mail, Phone, ArrowLeft } from 'lucide-react';

const Terms = () => {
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
              <FileText className="w-7 h-7 text-purple-600" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                Terms &amp; Conditions
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Effective Date: October 2026 &bull; Community Agreement
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-700 mb-8 leading-relaxed">
            Welcome to SpeakUp. By accessing or using this website, you agree to comply with and be bound by the following terms. Please read them carefully.
          </p>

          {/* Terms Content */}
          <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
            <section aria-labelledby="rules-heading">
              <h2 id="rules-heading" className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <Ban className="w-5 h-5 text-rose-600" />
                <span>1. Zero-Tolerance Code of Conduct</span>
              </h2>
              <p className="mb-2">
                Anonymity is a privilege created for honesty, healing, and empathy. The following activities will lead to an immediate ban and IP blocking:
              </p>
              <ul className="list-disc list-inside space-y-1.5 ml-2 text-slate-600">
                <li>Harassment, bullying, stalking, hate speech, racism, or discriminatory slurs.</li>
                <li>Sharing non-consensual imagery, sexually explicit media, or child abuse material.</li>
                <li>Doxxing or revealing another person's personal identifying information.</li>
                <li>Distributing malware, spam, phishing links, or automated bot scripts.</li>
                <li>Encouraging self-harm or violent crimes.</li>
              </ul>
            </section>

            <section aria-labelledby="disclaimer-heading">
              <h2 id="disclaimer-heading" className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span>2. Mental Health &amp; Peer Support Disclaimer</span>
              </h2>
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-amber-950 text-sm leading-relaxed">
                <strong>Important Notice:</strong> SpeakUp is a peer-to-peer anonymous listening and story-sharing platform. We are <strong>not</strong> medical providers, licensed therapists, or psychiatric emergency facilities. If you are experiencing suicidal thoughts or severe distress, please dial <a href="tel:18002738255" className="font-bold underline text-amber-900">1-800-273-8255</a> immediately or reach out to local emergency services.
              </div>
            </section>

            <section aria-labelledby="content-heading">
              <h2 id="content-heading" className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span>3. User Content &amp; License</span>
              </h2>
              <p>
                You retain ownership of the thoughts you submit. By posting a story or comment on SpeakUp, you grant us a non-exclusive, royalty-free license to display that anonymous text within the service. You warrant that your submissions do not infringe on copyrights or intellectual property.
              </p>
            </section>

            <section aria-labelledby="age-heading">
              <h2 id="age-heading" className="text-xl font-bold text-slate-900 mb-3">
                4. Age Requirement
              </h2>
              <p>
                You must be at least 13 years of age (or 16 where required by local jurisdiction) to use SpeakUp. If you are under the legal age, you may only use this service under the guidance of a parent or legal guardian.
              </p>
            </section>

            <section aria-labelledby="liability-heading">
              <h2 id="liability-heading" className="text-xl font-bold text-slate-900 mb-3">
                5. Limitation of Liability
              </h2>
              <p>
                SpeakUp is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without warranties of any kind. Under no circumstances shall SpeakUp or its contributors be held liable for direct, indirect, incidental, or consequential damages resulting from user interactions or platform outages.
              </p>
            </section>

            <section aria-labelledby="contact-heading" className="pt-6 border-t border-slate-200">
              <h2 id="contact-heading" className="text-xl font-bold text-slate-900 mb-3">
                6. Contact &amp; Violations
              </h2>
              <p className="mb-4">
                To report violations of these terms, or for general queries:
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

export default Terms;
