// Privacy-Friendly, Cookieless Analytics Utility
// Respects GDPR, CCPA, and User Consent

const isAnalyticsAllowed = () => {
  try {
    const consent = localStorage.getItem('speakup_cookie_consent');
    if (!consent) return true; // Default privacy mode allows anonymous aggregated counters
    const parsed = JSON.parse(consent);
    return parsed.analytics !== false;
  } catch {
    return true;
  }
};

export const trackPageView = (path) => {
  if (!isAnalyticsAllowed()) return;

  try {
    // In production, this can send an anonymous ping to an aggregated counter endpoint
    if (import.meta.env.DEV) {
      console.log(`[Anonymous Analytics] PageView: ${path}`);
    }
  } catch (e) {
    // Fail silently without blocking UI
  }
};

export const trackEvent = (category, action, label = null) => {
  if (!isAnalyticsAllowed()) return;

  try {
    if (import.meta.env.DEV) {
      console.log(`[Anonymous Analytics] Event: [${category}] ${action}${label ? ` - ${label}` : ''}`);
    }
  } catch (e) {
    // Fail silently
  }
};
