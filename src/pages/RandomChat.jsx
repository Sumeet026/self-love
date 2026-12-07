import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Send, UserX, Loader, Search, Sparkles, MessageCircle, RefreshCw, XCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const RandomChat = () => {
  const { socket, socketConnected, showSuccess, showError, showInfo } = useApp();
  const [status, setStatus] = useState('idle'); // idle | searching | matched | chatting
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [roomId, setRoomId] = useState('');
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    if (!socket) return;

    const handleWaiting = () => {
      setStatus('searching');
    };

    const handleMatched = (data) => {
      setStatus('matched');
      setRoomId(data.roomId);
      setPartnerName(data.partnerName);
      setMessages([
        {
          id: 'sys-start',
          content: `You are now connected with ${data.partnerName}. Both of you are completely anonymous. Say hello! 👋`,
          type: 'system',
          timestamp: new Date().toISOString(),
        },
      ]);
      showSuccess(`Connected with ${data.partnerName}!`);
      setTimeout(() => setStatus('chatting'), 800);
    };

    const handleReceiveMessage = (message) => {
      setMessages((prev) => [
        ...prev,
        {
          ...message,
          type: message.sender === socket.id ? 'sent' : 'received',
        },
      ]);
    };

    const handlePartnerTyping = () => {
      setIsTyping(true);
    };

    const handlePartnerStopTyping = () => {
      setIsTyping(false);
    };

    const handlePartnerLeft = () => {
      setMessages((prev) => [
        ...prev,
        {
          id: 'sys-left-' + Date.now(),
          content: 'Your partner has disconnected or left the chat.',
          type: 'system',
          timestamp: new Date().toISOString(),
        },
      ]);
      showInfo('Your chat partner has left the conversation.');
      setStatus('idle');
      setRoomId('');
    };

    const handleSearchCancelled = () => {
      setStatus('idle');
      showInfo('Stranger search cancelled.');
    };

    socket.on('waiting-for-match', handleWaiting);
    socket.on('chat-matched', handleMatched);
    socket.on('receive-message', handleReceiveMessage);
    socket.on('partner-typing', handlePartnerTyping);
    socket.on('partner-stop-typing', handlePartnerStopTyping);
    socket.on('partner-left', handlePartnerLeft);
    socket.on('search-cancelled', handleSearchCancelled);

    return () => {
      socket.off('waiting-for-match', handleWaiting);
      socket.off('chat-matched', handleMatched);
      socket.off('receive-message', handleReceiveMessage);
      socket.off('partner-typing', handlePartnerTyping);
      socket.off('partner-stop-typing', handlePartnerStopTyping);
      socket.off('partner-left', handlePartnerLeft);
      socket.off('search-cancelled', handleSearchCancelled);
    };
  }, [socket, showSuccess, showError, showInfo]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const startSearch = () => {
    if (!socket || !socketConnected) {
      showError('Unable to connect to chat server. Please wait a moment and try again.');
      return;
    }
    setMessages([]);
    socket.emit('find-stranger');
    setStatus('searching');
  };

  const cancelSearch = () => {
    if (!socket) return;
    socket.emit('cancel-search');
    setStatus('idle');
  };

  const sendMessage = (e) => {
    if (e) e.preventDefault();
    const trimmed = inputMessage.trim();
    if (!trimmed) return;
    if (!socket) {
      showError('Not connected to server.');
      return;
    }

    socket.emit('send-message', {
      content: trimmed,
    });

    setInputMessage('');
    socket.emit('stop-typing');
  };

  const handleTyping = (e) => {
    setInputMessage(e.target.value);

    if (!socket) return;
    socket.emit('typing');

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit('stop-typing');
    }, 1200);
  };

  const endChat = () => {
    if (!socket) return;
    socket.emit('end-chat');
    setStatus('idle');
    setRoomId('');
    setPartnerName('');
    setMessages((prev) => [
      ...prev,
      {
        id: 'sys-end-' + Date.now(),
        content: 'You ended the conversation.',
        type: 'system',
        timestamp: new Date().toISOString(),
      },
    ]);
    showInfo('You ended the conversation.');
  };

  return (
    <main className="min-h-screen py-6 sm:py-10 px-3 sm:px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-white/40 flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-700 via-purple-600 to-pink-600 p-5 sm:p-7 text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                  <span>1-on-1 Confidential Mode</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Random Stranger Chat
                </h1>
                <p className="text-white/80 text-xs sm:text-sm mt-1">
                  Matched randomly with one person at a time. No chat history is saved.
                </p>
              </div>
            </div>
          </div>

          {/* Status Bar */}
          <div className="bg-slate-100/90 px-4 sm:px-6 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2.5">
              <span
                className={`w-3 h-3 rounded-full flex-shrink-0 ${
                  status === 'chatting' || status === 'matched'
                    ? 'bg-emerald-500 ring-4 ring-emerald-500/20'
                    : status === 'searching'
                    ? 'bg-amber-500 animate-ping'
                    : 'bg-gray-400'
                }`}
              />
              <span className="font-semibold text-xs sm:text-sm text-gray-700">
                {status === 'idle' && (messages.length > 0 ? 'Conversation ended' : 'Ready to connect')}
                {status === 'searching' && 'Looking for an available stranger...'}
                {(status === 'matched' || status === 'chatting') && (
                  <span>
                    Talking with <strong className="text-purple-700">{partnerName}</strong>
                  </span>
                )}
              </span>
            </div>

            {/* Header Action Buttons */}
            {status === 'chatting' && (
              <button
                type="button"
                onClick={endChat}
                className="flex items-center space-x-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
              >
                <UserX className="w-3.5 h-3.5" />
                <span>Disconnect</span>
              </button>
            )}

            {status === 'searching' && (
              <button
                type="button"
                onClick={cancelSearch}
                className="flex items-center space-x-1.5 px-3 py-1.5 bg-gray-600 hover:bg-gray-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>Cancel Search</span>
              </button>
            )}

            {status === 'idle' && messages.length > 0 && (
              <button
                type="button"
                onClick={startSearch}
                className="flex items-center space-x-1.5 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Find Someone Else</span>
              </button>
            )}
          </div>

          {/* Chat Window Area */}
          <div className="h-[58vh] sm:h-[480px] flex flex-col justify-between bg-slate-50/50">
            {status === 'idle' && messages.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 text-center animate-fade-in">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center text-white shadow-xl mb-5 transform rotate-3">
                  <Search className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                  Meet an Anonymous Listener
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm max-w-md mx-auto mb-6 leading-relaxed">
                  Have a genuine, heart-to-heart conversation with someone new. No profiles, no pressure, just two people talking.
                </p>
                <button
                  type="button"
                  onClick={startSearch}
                  className="px-8 py-3.5 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-700 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center space-x-2 text-sm sm:text-base"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Start Anonymous Chat</span>
                </button>
              </div>
            ) : status === 'searching' ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
                <div className="relative mb-5">
                  <Loader className="w-14 h-14 sm:w-16 sm:h-16 text-purple-600 animate-spin" />
                  <div className="absolute inset-0 blur-xl bg-purple-400/30 rounded-full" />
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-1">
                  Matching with an online stranger...
                </h2>
                <p className="text-gray-500 text-xs sm:text-sm max-w-sm mx-auto mb-6">
                  Please hold on. We are connecting you with someone who is waiting to talk.
                </p>
                <button
                  type="button"
                  onClick={cancelSearch}
                  className="px-5 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-xl text-xs sm:text-sm transition-colors"
                >
                  Cancel and Go Back
                </button>
              </div>
            ) : (
              <>
                {/* Messages scroll box */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3.5">
                  {messages.map((message) => {
                    const isSystem = message.type === 'system';
                    const isSent = message.type === 'sent';

                    return (
                      <div
                        key={message.id}
                        className={`animate-fade-in flex ${
                          isSystem ? 'justify-center' : isSent ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        {isSystem ? (
                          <div className="bg-purple-100/90 text-purple-900 border border-purple-200 px-3.5 py-1.5 rounded-full text-xs font-medium max-w-md text-center shadow-sm">
                            {message.content}
                          </div>
                        ) : (
                          <div
                            className={`max-w-[85%] sm:max-w-[70%] px-4 py-3 rounded-2xl shadow-sm text-sm sm:text-base break-words-anywhere ${
                              isSent
                                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-br-xs'
                                : 'bg-white text-gray-800 border border-gray-200/80 rounded-bl-xs'
                            }`}
                          >
                            <p className="leading-relaxed">{message.content}</p>
                            <p
                              className={`text-[10px] sm:text-xs mt-1 text-right ${
                                isSent ? 'text-white/70' : 'text-gray-400'
                              }`}
                            >
                              {formatDistanceToNow(new Date(message.timestamp), {
                                addSuffix: true,
                              })}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex justify-start animate-fade-in">
                      <div className="bg-white border border-gray-200 px-4 py-2.5 rounded-2xl rounded-bl-xs shadow-sm flex items-center space-x-1.5">
                        <span className="text-xs text-gray-500 font-medium mr-1">
                          {partnerName || 'Partner'} is typing
                        </span>
                        <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce" />
                        <div
                          className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce"
                          style={{ animationDelay: '0.2s' }}
                        />
                        <div
                          className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce"
                          style={{ animationDelay: '0.4s' }}
                        />
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Chat Input Bar */}
                <div className="p-3 sm:p-4 bg-white border-t border-gray-200">
                  <form onSubmit={sendMessage} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={handleTyping}
                      disabled={status !== 'chatting'}
                      placeholder={
                        status === 'chatting'
                          ? 'Say hello and start a kind conversation...'
                          : 'Chat has ended. Click Find Someone Else above.'
                      }
                      className="flex-1 min-w-0 px-4 py-3 text-xs sm:text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 bg-white placeholder-gray-400 transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                      maxLength={1000}
                    />
                    <button
                      type="submit"
                      disabled={!inputMessage.trim() || status !== 'chatting'}
                      className="p-3 sm:px-5 sm:py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all flex-shrink-0 flex items-center space-x-1.5"
                      aria-label="Send message"
                    >
                      <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span className="hidden sm:inline text-xs sm:text-sm">Send</span>
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default RandomChat;
