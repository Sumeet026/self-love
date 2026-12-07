import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import Home from './pages/Home';
import Stories from './pages/Stories';
import RandomChat from './pages/RandomChat';
import PrivateRoom from './pages/PrivateRoom';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';
import { trackPageView } from './utils/analytics';

// Dynamic Page Title & Meta Description Manager + Analytics
function PageTitleManager() {
  const location = useLocation();

  useEffect(() => {
    let title = 'SpeakUp — Speak Your Heart Anonymously';
    let description = 'SpeakUp is a safe, completely anonymous space to share your untold stories, confessions, and chat 1-on-1 with strangers or friends in real-time.';

    switch (location.pathname) {
      case '/':
        title = 'SpeakUp — Speak Your Heart Without Fear of Judgment';
        description = 'A confidential sanctuary to unburden your thoughts, connect with empathetic strangers, and speak your truth freely. 100% anonymous.';
        break;
      case '/stories':
        title = 'Anonymous Stories & Confessions — SpeakUp';
        description = 'Read and share heartfelt anonymous stories, deep confessions, and life struggles without profiles, names, or judgments.';
        break;
      case '/random-chat':
        title = 'Random Stranger Chat — 1-on-1 Confidential — SpeakUp';
        description = 'Connect instantly with an anonymous stranger for a private text conversation. Messages are ephemeral and deleted upon exit.';
        break;
      case '/private-room':
        title = 'Private Chat Rooms — Temporary Encrypted Spaces — SpeakUp';
        description = 'Create or join private invite-only chat rooms with a temporary 6-character code. No logs or identities kept.';
        break;
      case '/about':
        title = 'About Us & Our Mission — SpeakUp';
        description = 'Learn why SpeakUp was built: to offer a safe, judgment-free harbor for authentic human connection and emotional healing.';
        break;
      case '/privacy':
        title = 'Privacy Policy & Anonymity Standards — SpeakUp';
        description = 'Our strict privacy pledge: zero tracking, no accounts, ephemeral chat storage, and radical data minimization.';
        break;
      case '/terms':
        title = 'Terms & Conditions & Community Guidelines — SpeakUp';
        description = 'Our community rules, zero-tolerance policies on abuse, and mental health peer support disclaimers.';
        break;
      default:
        title = '404 - Page Not Found — SpeakUp';
        description = 'The whisper or anonymous page you were looking for does not exist or has departed.';
        break;
    }

    document.title = title;

    // Update meta description tag dynamically
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    // Anonymous analytics page view ping
    trackPageView(location.pathname);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <AppProvider>
      <Router>
        <PageTitleManager />
        <div className="min-h-screen flex flex-col w-full max-w-full overflow-x-hidden">
          <Header />
          <div className="flex-1 w-full max-w-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/stories" element={<Stories />} />
              <Route path="/random-chat" element={<RandomChat />} />
              <Route path="/private-room" element={<PrivateRoom />} />
              <Route path="/about" element={<About />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Footer />
          <CookieConsent />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
