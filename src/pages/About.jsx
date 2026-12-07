import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, ShieldCheck, MessageCircle, BookOpen, Users, Phone, Mail, ArrowRight, ArrowLeft } from 'lucide-react';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const values = [
    {
      icon: ShieldCheck,
      title: 'Zero Judgment, Pure Anonymity',
      description: 'We believe people open up most honestly when their real identity, profile pictures, and follower counts are eliminated from the equation.',
    },
    {
      icon: Heart,
      title: 'Compassion First',
      description: 'Everyone you meet is fighting a battle you know nothing about. We cultivate a space that values deep empathy, active listening, and warmth.',
    },
    {
      icon: MessageCircle,
      title: 'Ephemeral By Design',
      description: 'Conversations in 1-on-1 stranger chat exist solely in the moment. Nothing is recorded, indexed, or stored once you disconnect.',
    },
  ];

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
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-purple-800 text-xs font-bold mb-4">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>Our Story &amp; Purpose</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 mb-4">
              A Quiet Harbor for Every Soul
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              SpeakUp was created on a simple truth: sometimes the hardest things to say are the ones you cannot tell the people in your real life.
            </p>
          </div>

          {/* Narrative */}
          <div className="space-y-6 text-slate-700 text-base leading-relaxed mb-12">
            <p>
              In our hyper-connected world, social networks have turned life into a performance. We worry about how our struggles might look to friends, family, and colleagues. We fear being seen as weak, broken, or burdensome.
            </p>
            <p>
              Because of this fear, millions of people carry immense weights in silence—loneliness, grief, unrequited love, workplace anxiety, and unspoken dreams.
            </p>
            <p className="font-semibold text-purple-900 bg-purple-50 p-4 rounded-2xl border border-purple-100">
              SpeakUp exists to give those feelings a voice. Here, you are not your job title, your appearance, or your follower count. You are simply a human being with thoughts worth hearing.
            </p>
          </div>

          {/* Core Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg mb-2">{v.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{v.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Crisis Hotline Integration */}
          <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-amber-950 text-base">In Crisis or Need Immediate Support?</h3>
              <p className="text-xs sm:text-sm text-amber-900/80 mt-0.5">
                If you are overwhelmed or thinking of self-harm, please connect with certified crisis counselors.
              </p>
            </div>
            <a
              href="tel:18002738255"
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm transition-colors flex-shrink-0"
            >
              <Phone className="w-4 h-4" />
              <span>Call 1-800-273-8255</span>
            </a>
          </div>

          {/* CTA Box */}
          <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-700 via-pink-600 to-purple-800 text-white text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">Ready to Unburden Your Mind?</h2>
            <p className="text-white/80 text-sm sm:text-base max-w-lg mx-auto mb-6">
              Start by reading confessions from others or initiate a live 1-on-1 conversation right now.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/random-chat"
                className="w-full sm:w-auto px-6 py-3.5 bg-white text-purple-700 hover:bg-yellow-300 hover:text-purple-900 font-bold rounded-xl text-sm transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Talk with a Stranger</span>
              </Link>
              <Link
                to="/stories"
                className="w-full sm:w-auto px-6 py-3.5 bg-white/15 hover:bg-white/25 text-white font-bold rounded-xl text-sm border border-white/30 transition-all flex items-center justify-center space-x-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Explore Stories</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default About;
