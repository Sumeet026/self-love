import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import StoryCard from '../components/StoryCard';
import { Send, Loader, Sparkles, MessageCircle, RefreshCw } from 'lucide-react';

const Stories = () => {
  const { stories, loading, fetchStories, postStory, showError } = useApp();
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('neutral');
  const [honeypot, setHoneypot] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [lastPostTime, setLastPostTime] = useState(0);

  useEffect(() => {
    fetchStories();
  }, []);

  const moods = [
    { value: 'happy', label: '😊 Joyful', color: 'bg-yellow-100 hover:bg-yellow-200 text-yellow-950 border-yellow-300 font-bold' },
    { value: 'sad', label: '😢 Heartbroken', color: 'bg-blue-100 hover:bg-blue-200 text-blue-950 border-blue-300 font-bold' },
    { value: 'angry', label: '😠 Frustrated', color: 'bg-red-100 hover:bg-red-200 text-red-950 border-red-300 font-bold' },
    { value: 'confused', label: '😕 Seeking Advice', color: 'bg-purple-100 hover:bg-purple-200 text-purple-950 border-purple-300 font-bold' },
    { value: 'neutral', label: '💭 Deep Thoughts', color: 'bg-slate-100 hover:bg-slate-200 text-slate-950 border-slate-300 font-bold' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot bot check
    if (honeypot) {
      console.warn('Bot detected by honeypot.');
      return;
    }

    const trimmed = content.trim();

    // Anti-spam cooldown (minimum 4 seconds between posts)
    const now = Date.now();
    if (now - lastPostTime < 4000) {
      const waitSec = Math.ceil((4000 - (now - lastPostTime)) / 1000);
      setValidationError(`Please wait ${waitSec}s before posting again.`);
      showError(`Please wait a few seconds before sharing another story.`);
      return;
    }

    if (!trimmed) {
      setValidationError('Please write your story before submitting.');
      showError('Please write your story before submitting.');
      return;
    }

    if (trimmed.length < 10) {
      setValidationError('Your story must be at least 10 characters long.');
      showError('Story is too short. Please share at least a sentence.');
      return;
    }

    if (trimmed.length > 1000) {
      setValidationError('Your story exceeds the 1000 character maximum limit.');
      showError('Please trim your story under 1000 characters.');
      return;
    }

    setValidationError('');
    setIsPosting(true);
    try {
      await postStory(trimmed, mood);
      setContent('');
      setMood('neutral');
      setLastPostTime(Date.now());
    } catch (error) {
      console.error('Failed to post story:', error);
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <main className="min-h-screen py-8 sm:py-12 px-3 sm:px-4">
      <div className="container mx-auto max-w-3xl">
        {/* Page Title & Intro */}
        <div className="text-center mb-8 animate-fade-in text-white">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-yellow-300 text-xs sm:text-sm font-semibold mb-3">
            <Sparkles className="w-4 h-4" />
            <span>100% Anonymous Feed &bull; No Identity Required</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-2">
            Community Whispers &amp; Stories
          </h1>
          <p className="text-white/80 text-sm sm:text-base max-w-xl mx-auto">
            Read raw, unfiltered experiences from anonymous souls around the world, or share whatever is weighing on your heart today.
          </p>
        </div>

        {/* Post Form */}
        <section aria-labelledby="share-story-heading" className="bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl p-5 sm:p-8 mb-8 border border-white/40 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 id="share-story-heading" className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
              <MessageCircle className="w-6 h-6 text-purple-600" />
              <span>Share Your Truth</span>
            </h2>
            <span className="text-xs font-semibold px-2.5 py-1 bg-purple-100 text-purple-800 rounded-full">
              Anonymous
            </span>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Anti-spam honeypot (invisible to humans, traps bots) */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website_url">Leave this empty</label>
              <input
                id="website_url"
                type="text"
                name="website_url"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex="-1"
                autoComplete="off"
              />
            </div>

            <label htmlFor="story-content" className="sr-only">
              Your anonymous story or confession
            </label>
            <textarea
              id="story-content"
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (validationError) setValidationError('');
              }}
              placeholder="What cannot be said out loud? Share a struggle, a confession, a joyful win, or a feeling you are carrying alone..."
              className="w-full px-4 py-3 sm:py-3.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent resize-none text-slate-900 placeholder-gray-400 text-sm sm:text-base leading-relaxed transition-all"
              rows="5"
              maxLength={1000}
            />

            {/* Error Message */}
            {validationError && (
              <p className="mt-1 text-sm font-medium text-rose-600">
                {validationError}
              </p>
            )}

            {/* Mood Selection & Actions */}
            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                  Select your current mood or tone:
                </p>
                <div className="flex flex-wrap gap-2">
                  {moods.map((m) => (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => setMood(m.value)}
                      className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-sm font-medium transition-all border ${
                        m.color
                      } ${
                        mood === m.value
                          ? 'ring-2 ring-purple-600 ring-offset-1 font-bold shadow-sm scale-105'
                          : 'opacity-85 hover:opacity-100'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-gray-200">
                <span
                  className={`text-xs ${
                    content.length > 900
                      ? 'text-rose-600 font-bold'
                      : 'text-gray-500 font-medium'
                  }`}
                >
                  {content.length}/1000 characters
                </span>

                <button
                  type="submit"
                  disabled={isPosting || !content.trim()}
                  className="flex items-center justify-center space-x-2 px-7 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all transform active:scale-95"
                >
                  {isPosting ? (
                    <Loader className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                  <span>{isPosting ? 'Publishing...' : 'Post Anonymously'}</span>
                </button>
              </div>
            </div>
          </form>
        </section>

        {/* Stories Feed Header */}
        <div className="flex items-center justify-between mb-5 px-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <span>Recent Confessions</span>
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full text-white font-normal">
              {stories.length}
            </span>
          </h2>
          <button
            onClick={fetchStories}
            disabled={loading}
            className="flex items-center space-x-1.5 text-xs sm:text-sm text-white/80 hover:text-white px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            title="Refresh feed"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Stories Feed List */}
        <div className="space-y-4">
          {loading && stories.length === 0 ? (
            <div className="flex flex-col justify-center items-center py-16 bg-white/10 backdrop-blur-md rounded-2xl text-white">
              <Loader className="w-8 h-8 text-yellow-300 animate-spin mb-3" />
              <p className="text-sm font-medium">Gathering stories from the community...</p>
            </div>
          ) : stories.length === 0 ? (
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-10 text-center text-white border border-white/20">
              <p className="text-lg font-bold mb-1">No stories shared yet.</p>
              <p className="text-sm text-white/80 mb-4">
                Be the brave soul who breaks the silence with the first post!
              </p>
            </div>
          ) : (
            stories.map((story) => <StoryCard key={story.id} story={story} />)
          )}
        </div>
      </div>
    </main>
  );
};

export default Stories;
