import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import io from 'socket.io-client';
import axios from 'axios';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const AppContext = createContext();

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';

export const AppProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [socketConnected, setSocketConnected] = useState(false);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Toast Management
  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto dismiss after 3.5 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  }, [removeToast]);

  const showSuccess = useCallback((message) => addToast(message, 'success'), [addToast]);
  const showError = useCallback((message) => addToast(message, 'error'), [addToast]);
  const showInfo = useCallback((message) => addToast(message, 'info'), [addToast]);

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io(SOCKET_URL, {
      reconnectionAttempts: 5,
      timeout: 10000,
    });
    setSocket(newSocket);

    newSocket.on('connect', () => {
      setSocketConnected(true);
    });

    newSocket.on('disconnect', () => {
      setSocketConnected(false);
    });

    newSocket.on('connect_error', () => {
      setSocketConnected(false);
    });

    // Listen for new stories
    newSocket.on('new-story', (story) => {
      setStories((prev) => [story, ...prev]);
    });

    // Listen for story updates
    newSocket.on('story-updated', (updatedStory) => {
      setStories((prev) =>
        prev.map((story) =>
          story.id === updatedStory.id ? updatedStory : story
        )
      );
    });

    return () => {
      newSocket.close();
    };
  }, []);

  // Fetch stories
  const fetchStories = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/api/stories`, { timeout: 8000 });
      setStories(response.data);
    } catch (error) {
      console.error('Error fetching stories:', error);
      showError('Could not load stories. Please check your internet connection.');
    } finally {
      setLoading(false);
    }
  };

  // Post a new story
  const postStory = async (content, mood) => {
    try {
      const response = await axios.post(`${API_URL}/api/stories`, {
        content,
        mood,
      });
      showSuccess('Your story has been shared anonymously!');
      return response.data;
    } catch (error) {
      console.error('Error posting story:', error);
      showError('Failed to share your story. Please try again.');
      throw error;
    }
  };

  // React to a story
  const reactToStory = async (storyId, reaction) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/stories/${storyId}/react`,
        { reaction }
      );
      showSuccess('Reaction added!');
      return response.data;
    } catch (error) {
      console.error('Error reacting to story:', error);
      showError('Could not record reaction.');
      throw error;
    }
  };

  // Add comment to story
  const addComment = async (storyId, content) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/stories/${storyId}/comment`,
        { content }
      );
      showSuccess('Comment posted anonymously!');
      return response.data;
    } catch (error) {
      console.error('Error adding comment:', error);
      showError('Failed to post comment.');
      throw error;
    }
  };

  const value = {
    socket,
    socketConnected,
    stories,
    loading,
    fetchStories,
    postStory,
    reactToStory,
    addComment,
    showSuccess,
    showError,
    showInfo,
  };

  return (
    <AppContext.Provider value={value}>
      {children}

      {/* Floating Toast Container */}
      <div
        className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col space-y-2 w-full max-w-sm px-4 pointer-events-none"
        aria-live="polite"
      >
        {toasts.map((toast) => {
          const isSuccess = toast.type === 'success';
          const isError = toast.type === 'error';

          return (
            <div
              key={toast.id}
              className={`animate-toast pointer-events-auto flex items-center justify-between p-3.5 rounded-xl shadow-2xl border text-sm font-medium transition-all ${
                isSuccess
                  ? 'bg-emerald-900/90 border-emerald-500/50 text-emerald-100 backdrop-blur-md'
                  : isError
                  ? 'bg-rose-900/90 border-rose-500/50 text-rose-100 backdrop-blur-md'
                  : 'bg-purple-900/90 border-purple-500/50 text-purple-100 backdrop-blur-md'
              }`}
            >
              <div className="flex items-center space-x-2.5 flex-1 pr-2">
                {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />}
                {isError && <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />}
                {!isSuccess && !isError && <Info className="w-5 h-5 text-purple-400 flex-shrink-0" />}
                <span className="leading-snug break-words-anywhere">{toast.message}</span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="p-1 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
