import { useState } from 'react';
import { Heart, Users, Smile, ThumbsUp, MessageSquare, Send, Loader } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useApp } from '../context/AppContext';

const StoryCard = ({ story }) => {
  const { reactToStory, addComment, showError } = useApp();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isCommenting, setIsCommenting] = useState(false);
  const [isReacting, setIsReacting] = useState(false);

  const moodColors = {
    happy: 'bg-yellow-50/90 border-yellow-300/80',
    sad: 'bg-blue-50/90 border-blue-300/80',
    angry: 'bg-red-50/90 border-red-300/80',
    confused: 'bg-purple-50/90 border-purple-300/80',
    neutral: 'bg-slate-50/95 border-slate-300/80',
  };

  const moodEmojis = {
    happy: '😊',
    sad: '😢',
    angry: '😠',
    confused: '😕',
    neutral: '💭',
  };

  const moodLabels = {
    happy: 'Joyful',
    sad: 'Heartbroken',
    angry: 'Frustrated',
    confused: 'Seeking Advice',
    neutral: 'Deep Thoughts',
  };

  const reactions = [
    { type: 'heart', icon: Heart, label: 'Sending Love', activeColor: 'text-rose-600 bg-rose-50 hover:bg-rose-100' },
    { type: 'hug', icon: Users, label: 'Warm Hug', activeColor: 'text-blue-600 bg-blue-50 hover:bg-blue-100' },
    { type: 'support', icon: ThumbsUp, label: 'You Got This', activeColor: 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100' },
    { type: 'relate', icon: Smile, label: 'I Relate', activeColor: 'text-purple-600 bg-purple-50 hover:bg-purple-100' },
  ];

  const handleReaction = async (reactionType) => {
    if (isReacting) return;
    setIsReacting(true);
    try {
      await reactToStory(story.id, reactionType);
    } catch (error) {
      console.error('Failed to react:', error);
    } finally {
      setTimeout(() => setIsReacting(false), 400);
    }
  };

  const handleAddComment = async (e) => {
    if (e) e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) {
      showError('Please write a message before posting your comment.');
      return;
    }

    if (trimmed.length < 2) {
      showError('Comment is too short. Please write at least a few words.');
      return;
    }

    if (trimmed.length > 400) {
      showError('Comment exceeds 400 characters limit.');
      return;
    }

    setIsCommenting(true);
    try {
      await addComment(story.id, trimmed);
      setCommentText('');
    } catch (error) {
      console.error('Failed to add comment:', error);
    } finally {
      setIsCommenting(false);
    }
  };

  return (
    <article className={`rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-7 animate-fade-in card-hover border-2 ${moodColors[story.mood] || moodColors.neutral} overflow-hidden max-w-full`}>
      {/* Author & Mood Header */}
      <div className="flex items-center justify-between mb-4 gap-2">
        <div className="flex items-center space-x-3 min-w-0">
          <div className="w-10 h-10 sm:w-11 sm:h-11 bg-gradient-to-tr from-purple-600 via-pink-600 to-amber-500 rounded-full flex items-center justify-center text-white font-black text-base shadow flex-shrink-0">
            {story.author.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="font-bold text-gray-900 text-sm sm:text-base truncate">
              {story.author}
            </p>
            <p className="text-xs text-gray-500">
              {formatDistanceToNow(new Date(story.timestamp), { addSuffix: true })}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-white/80 border border-gray-200/80 shadow-sm flex-shrink-0" title={`Mood: ${moodLabels[story.mood] || 'Thought'}`}>
          <span className="text-xl sm:text-2xl leading-none">{moodEmojis[story.mood] || '💭'}</span>
          <span className="text-xs font-semibold text-gray-700 hidden sm:inline">
            {moodLabels[story.mood] || 'Thought'}
          </span>
        </div>
      </div>

      {/* Story Content */}
      <p className="text-gray-800 text-sm sm:text-base mb-5 whitespace-pre-wrap leading-relaxed break-words-anywhere font-normal">
        {story.content}
      </p>

      {/* Reactions & Comment Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-gray-200/80">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {reactions.map((reaction) => {
            const Icon = reaction.icon;
            const count = story.reactions?.[reaction.type] || 0;
            return (
              <button
                key={reaction.type}
                type="button"
                onClick={() => handleReaction(reaction.type)}
                disabled={isReacting}
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-full transition-all text-xs sm:text-sm font-semibold border border-transparent hover:border-gray-300 ${reaction.activeColor}`}
                title={reaction.label}
                aria-label={`${reaction.label} (${count})`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{count}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowComments(!showComments)}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors border ${
            showComments
              ? 'bg-purple-100 text-purple-800 border-purple-300'
              : 'bg-white/80 text-gray-700 border-gray-200 hover:bg-gray-100'
          }`}
          aria-expanded={showComments}
          aria-label={`Toggle comments (${story.comments?.length || 0})`}
        >
          <MessageSquare className="w-4 h-4 text-purple-600 flex-shrink-0" />
          <span>{story.comments?.length || 0}</span>
          <span className="hidden sm:inline">Responses</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-5 pt-4 border-t border-gray-200/80 animate-fade-in">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-3">
            Anonymous Responses ({story.comments?.length || 0})
          </h4>

          {story.comments && story.comments.length > 0 ? (
            <div className="space-y-2.5 mb-4 max-h-72 overflow-y-auto pr-1">
              {story.comments.map((comment) => (
                <div key={comment.id} className="bg-white/90 rounded-xl p-3 border border-gray-200/80 shadow-sm">
                  <div className="flex items-start space-x-2.5">
                    <div className="w-7 h-7 bg-gradient-to-tr from-cyan-600 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">
                      {comment.author.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-bold text-gray-800 truncate">{comment.author}</p>
                        <p className="text-[11px] text-gray-400 flex-shrink-0">
                          {formatDistanceToNow(new Date(comment.timestamp), { addSuffix: true })}
                        </p>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-snug break-words-anywhere">
                        {comment.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-500 italic mb-4">
              No replies yet. Be the first to leave an encouraging word!
            </p>
          )}

          {/* Comment Input Form */}
          <form onSubmit={handleAddComment} className="flex gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Leave an encouraging anonymous response..."
              className="flex-1 min-w-0 px-3.5 py-2.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 bg-white placeholder-gray-400 transition-all"
              maxLength={400}
            />
            <button
              type="submit"
              disabled={isCommenting || !commentText.trim()}
              className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-1.5 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm flex-shrink-0"
              aria-label="Submit anonymous response"
            >
              {isCommenting ? (
                <Loader className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">Reply</span>
            </button>
          </form>
        </div>
      )}
    </article>
  );
};

export default StoryCard;
