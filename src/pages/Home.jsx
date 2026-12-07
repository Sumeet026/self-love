import { Link } from 'react-router-dom';
import { MessageCircle, BookOpen, Users, Sparkles, ShieldCheck, Lock, Zap, Phone, Mail, ArrowRight, Heart } from 'lucide-react';

const Home = () => {
  const features = [
    {
      title: 'Anonymous Stories',
      description: 'Share your raw thoughts, secret struggles, or untold confessions with a caring global community without ever revealing your name.',
      icon: BookOpen,
      path: '/stories',
      color: 'from-blue-500 to-cyan-500',
      gradient: 'bg-gradient-to-br from-blue-50/90 to-cyan-50/90',
      tag: 'Public Feed',
    },
    {
      title: 'Random 1-on-1 Chat',
      description: 'Need someone to just listen? Get instantly paired with a stranger for an honest, anonymous text conversation that disappears when you leave.',
      icon: MessageCircle,
      path: '/random-chat',
      color: 'from-purple-500 to-pink-500',
      gradient: 'bg-gradient-to-br from-purple-50/90 to-pink-50/90',
      tag: 'Instant Match',
    },
    {
      title: 'Private Rooms',
      description: 'Create an encrypted room code and invite friends or confidential partners to talk anonymously without saving logs or accounts.',
      icon: Users,
      path: '/private-room',
      color: 'from-emerald-500 to-teal-500',
      gradient: 'bg-gradient-to-br from-emerald-50/90 to-teal-50/90',
      tag: 'Invite Only',
    },
  ];

  const stats = [
    { icon: ShieldCheck, label: 'Identity Protection', value: '100% Anonymous' },
    { icon: Lock, label: 'No Signup', value: 'Zero Data Logged' },
    { icon: Zap, label: 'Live Connection', value: 'Instant Text' },
  ];

  return (
    <main className="min-h-screen overflow-x-hidden">
      <div className="container mx-auto px-4 py-8 sm:py-16 max-w-6xl">
        {/* Hero Section */}
        <section aria-labelledby="hero-title" className="text-center mb-16 sm:mb-20 animate-fade-in">
          <div className="flex justify-center mb-5">
            <div className="relative">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-gradient-to-tr from-yellow-300 via-pink-400 to-purple-500 p-1 shadow-2xl flex items-center justify-center transform hover:scale-105 transition-transform">
                <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <div className="absolute inset-0 blur-2xl bg-yellow-300/40 rounded-full -z-10" />
            </div>
          </div>

          <h1 id="hero-title" className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-4 sm:mb-6 leading-tight tracking-tight">
            Speak Your Heart
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-200 to-purple-200 mt-1 sm:mt-2">
              Without Fear of Judgment
            </span>
          </h1>

          <p className="text-base sm:text-xl text-white/90 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed px-2">
            A quiet sanctuary to unburden the thoughts you can't tell your friends, connect with empathetic strangers, and speak your truth freely.
          </p>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4 mb-8 sm:mb-10 px-2">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="flex items-center space-x-2 px-4 py-2 bg-white/15 backdrop-blur-md rounded-full border border-white/20 text-xs sm:text-sm text-white shadow-sm"
                >
                  <Icon className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                  <span className="font-medium text-white/90">{stat.label}:</span>
                  <span className="text-yellow-300 font-bold">{stat.value}</span>
                </div>
              );
            })}
          </div>

          {/* ONE Clear Primary Call to Action */}
          <div className="flex flex-col items-center justify-center max-w-md mx-auto">
            <Link
              to="/random-chat"
              className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-400 hover:from-yellow-200 hover:to-amber-200 text-slate-950 font-black text-lg sm:text-xl rounded-2xl shadow-2xl hover:shadow-[0_20px_50px_rgba(251,191,36,0.4)] transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center space-x-3 border-2 border-yellow-100"
              aria-label="Start Chatting Anonymously Now"
            >
              <MessageCircle className="w-6 h-6 text-slate-950" aria-hidden="true" />
              <span>Start Chatting Anonymously</span>
              <ArrowRight className="w-5 h-5 text-slate-950" aria-hidden="true" />
            </Link>

            {/* Secondary Option */}
            <div className="mt-4 flex items-center space-x-2 text-sm text-white/90">
              <span>Looking to read first?</span>
              <Link
                to="/stories"
                className="font-bold underline text-white hover:text-yellow-300 transition-colors"
              >
                Browse Confessions &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section aria-labelledby="features-title" className="mb-16 sm:mb-20">
          <h2 id="features-title" className="sr-only">Platform Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={index}
                  to={feature.path}
                  className="group block rounded-3xl transition-transform"
                >
                  <div className={`${feature.gradient} rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between shadow-xl border border-white/40 card-hover`}>
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                          <Icon className="w-7 h-7" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/80 text-gray-700 border border-gray-200">
                          {feature.tag}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-3 group-hover:text-purple-700 transition-colors">
                        {feature.title}
                      </h3>

                      <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                        {feature.description}
                      </p>
                    </div>

                    <div className="inline-flex items-center space-x-2 text-sm sm:text-base font-bold text-purple-700 group-hover:translate-x-1 transition-transform">
                      <span>Enter now</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Why SpeakUp & Immediate Help Box */}
        <section aria-labelledby="why-title" className="max-w-5xl mx-auto mb-10">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-12 border border-white/20 shadow-2xl text-white">
            <h2 id="why-title" className="text-2xl sm:text-4xl font-extrabold mb-4 text-center">
              Why We Built SpeakUp
            </h2>
            <p className="text-center text-white/90 text-sm sm:text-base max-w-2xl mx-auto mb-10 leading-relaxed">
              Every day, millions carry heavy burdens because they are terrified of being judged by friends or family. SpeakUp gives you an anonymous outlet to speak, heal, and find comfort.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-8">
              <div className="p-4 sm:p-6 rounded-2xl bg-white/10 border border-white/10">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-yellow-300 text-yellow-900 flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold">Absolute Anonymity</h3>
                </div>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  No usernames to register, no emails, no passwords. You are assigned randomized codenames so you remain entirely faceless.
                </p>
              </div>

              <div className="p-4 sm:p-6 rounded-2xl bg-white/10 border border-white/10">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-pink-400 text-white flex items-center justify-center font-bold">
                    <Heart className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold">Empathetic Human Care</h3>
                </div>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  Connect with real individuals who listen with compassion rather than advice. Sometimes, being heard is all that matters.
                </p>
              </div>
            </div>

            {/* Clickable Helpline & Support Banner */}
            <div className="p-5 sm:p-6 rounded-2xl bg-yellow-400/20 border border-yellow-300/40 text-yellow-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <p className="font-bold text-sm sm:text-base text-yellow-200">
                  Are you in distress or need crisis counsel right now?
                </p>
                <p className="text-xs text-white/80 mt-0.5">
                  Reach free, confidential counselors 24/7. Your life and well-being matter.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {/* Clickable Phone Number */}
                <a
                  href="tel:18002738255"
                  className="inline-flex items-center space-x-2 px-4 py-2.5 bg-yellow-300 hover:bg-yellow-200 text-slate-900 font-bold rounded-xl text-xs sm:text-sm shadow-md transition-colors"
                  title="Call Crisis Lifeline"
                >
                  <Phone className="w-4 h-4 text-slate-900" />
                  <span>Call 1-800-273-8255</span>
                </a>

                {/* Clickable Email */}
                <a
                  href="mailto:support@speakup-anonymous.com"
                  className="inline-flex items-center space-x-2 px-4 py-2.5 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-xl text-xs sm:text-sm border border-white/30 transition-colors"
                  title="Email Support"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Team</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Home;
