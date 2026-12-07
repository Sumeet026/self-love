import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Send, Copy, Users, Loader, Check, ArrowLeft, LogOut, KeyRound, ShieldAlert } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const PrivateRoom = () => {
  const { socket, socketConnected, showSuccess, showError, showInfo } = useApp();
  const [mode, setMode] = useState('choose'); // choose | create | join
  const [roomId, setRoomId] = useState('');
  const [inputRoomId, setInputRoomId] = useState('');
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!socket) return;

    const handleUserJoined = (data) => {
      setMessages((prev) => [
        ...prev,
        {
          id: 'sys-join-' + Date.now(),
          content: `${data.userName || 'Someone'} entered the room`,
          type: 'system',
          timestamp: new Date().toISOString(),
        },
      ]);
      showInfo(`${data.userName || 'A participant'} joined the room`);
    };

    const handleUserLeft = (data) => {
      setMessages((prev) => [
        ...prev,
        {
          id: 'sys-left-' + Date.now(),
          content: `${data.userName || 'A participant'} left the room`,
          type: 'system',
          timestamp: new Date().toISOString(),
        },
      ]);
    };

    const handleRoomMessage = (message) => {
      setMessages((prev) => [
        ...prev,
        {
          ...message,
          type: message.sender === socket.id ? 'sent' : 'received',
        },
      ]);
    };

    socket.on('user-joined', handleUserJoined);
    socket.on('user-left', handleUserLeft);
    socket.on('room-message-received', handleRoomMessage);

    return () => {
      socket.off('user-joined', handleUserJoined);
      socket.off('user-left', handleUserLeft);
      socket.off('room-message-received', handleRoomMessage);
    };
  }, [socket, showInfo]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const createRoom = () => {
    if (!socket || !socketConnected) {
      showError('Unable to connect to chat server. Please retry in a moment.');
      return;
    }

    setMode('create');
    socket.emit('create-room', (response) => {
      if (response && response.roomId) {
        setRoomId(response.roomId);
        setIsConnected(true);
        setMessages([
          {
            id: 'sys-created',
            content: `Private room created! Share code "${response.roomId}" with your friends.`,
            type: 'system',
            timestamp: new Date().toISOString(),
          },
        ]);
        showSuccess(`Room created! Code: ${response.roomId}`);
      } else {
        showError('Could not generate private room. Please try again.');
        setMode('choose');
      }
    });
  };

  const joinRoom = () => {
    const cleanedCode = inputRoomId.trim().toUpperCase();
    if (!cleanedCode) {
      setError('Please enter a room code.');
      showError('Please enter a room code.');
      return;
    }

    if (cleanedCode.length < 5) {
      setError('Room code must be at least 5 characters.');
      showError('Room code must be at least 5 characters.');
      return;
    }

    if (!socket || !socketConnected) {
      showError('Unable to connect to server. Please check your connection.');
      return;
    }

    setError('');
    socket.emit('join-room', { roomId: cleanedCode }, (response) => {
      if (response.error) {
        setError(response.error);
        showError(response.error);
      } else {
        setRoomId(response.roomId);
        setIsConnected(true);
        setMessages([
          {
            id: 'sys-joined',
            content: `You entered private room "${response.roomId}".`,
            type: 'system',
            timestamp: new Date().toISOString(),
          },
        ]);
        showSuccess(`Joined room ${response.roomId}!`);
      }
    });
  };

  const sendMessage = (e) => {
    if (e) e.preventDefault();
    const trimmed = inputMessage.trim();
    if (!trimmed || !socket || !roomId) return;

    socket.emit('room-message', {
      roomId,
      content: trimmed,
    });

    setInputMessage('');
  };

  const copyRoomId = () => {
    if (!roomId) return;
    navigator.clipboard.writeText(roomId);
    setCopied(true);
    showSuccess('Room code copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const leaveRoom = () => {
    if (socket && roomId) {
      socket.emit('leave-room', { roomId });
    }
    setMode('choose');
    setRoomId('');
    setInputRoomId('');
    setMessages([]);
    setIsConnected(false);
    setError('');
    showInfo('You exited the room.');
  };

  return (
    <main className="min-h-screen py-6 sm:py-10 px-3 sm:px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-white/40 flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-700 via-teal-600 to-cyan-600 p-5 sm:p-7 text-white">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Private Room Chat
            </h1>
            <p className="text-white/80 text-xs sm:text-sm mt-1">
              Create an invite-only temporary room or enter an existing 6-character code.
            </p>
          </div>

          {/* Connected Room Action Bar */}
          {isConnected && (
            <div className="bg-slate-100/90 px-4 sm:px-6 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
                <span className="text-xs sm:text-sm font-semibold text-gray-700">Room Code:</span>
                <span className="font-mono font-bold text-sm sm:text-base text-teal-800 bg-teal-100/80 px-2.5 py-0.5 rounded-lg border border-teal-300">
                  {roomId}
                </span>
                <button
                  type="button"
                  onClick={copyRoomId}
                  className="p-1.5 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors flex items-center space-x-1"
                  title="Copy room code"
                  aria-label="Copy room code"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span className="text-xs text-gray-500 hidden sm:inline">
                    {copied ? 'Copied' : 'Copy'}
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={leaveRoom}
                className="flex items-center space-x-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Leave Room</span>
              </button>
            </div>
          )}

          {/* Content Area */}
          <div className="h-[58vh] sm:h-[480px] flex flex-col justify-between bg-slate-50/50">
            {!isConnected ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 text-center animate-fade-in">
                {mode === 'choose' ? (
                  <>
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-emerald-500 to-teal-600 rounded-3xl flex items-center justify-center text-white shadow-xl mb-5 transform -rotate-3">
                      <Users className="w-8 h-8 sm:w-10 sm:h-10" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                      Private Anonymous Space
                    </h2>
                    <p className="text-gray-600 text-xs sm:text-sm max-w-md mx-auto mb-6 leading-relaxed">
                      Only people who have the code can join. Chat in real-time with zero identity leaks.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
                      <button
                        type="button"
                        onClick={createRoom}
                        className="flex-1 py-3.5 px-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold rounded-2xl shadow-lg transition-all transform hover:-translate-y-0.5 active:scale-95 text-sm sm:text-base"
                      >
                        Create New Room
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMode('join');
                          setError('');
                        }}
                        className="flex-1 py-3.5 px-6 bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-600 font-bold rounded-2xl shadow transition-all active:scale-95 text-sm sm:text-base"
                      >
                        Enter Room Code
                      </button>
                    </div>
                  </>
                ) : mode === 'create' ? (
                  <div className="text-center animate-fade-in">
                    <Loader className="w-12 h-12 text-teal-600 animate-spin mb-4 mx-auto" />
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1">
                      Setting Up Private Room...
                    </h3>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      Generating an encrypted room ID for you and your group.
                    </p>
                  </div>
                ) : (
                  <div className="w-full max-w-sm animate-fade-in text-left">
                    <div className="flex items-center space-x-2 text-teal-800 font-bold mb-4 justify-center">
                      <KeyRound className="w-6 h-6 text-teal-600" />
                      <h3 className="text-xl">Join Existing Room</h3>
                    </div>

                    <form onSubmit={(e) => { e.preventDefault(); joinRoom(); }} className="space-y-4">
                      <div>
                        <label htmlFor="room-code-input" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                          Enter 6-Character Code
                        </label>
                        <input
                          id="room-code-input"
                          type="text"
                          value={inputRoomId}
                          onChange={(e) => {
                            setInputRoomId(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''));
                            if (error) setError('');
                          }}
                          placeholder="e.g. 7K9X2M"
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent text-center text-xl font-mono uppercase tracking-widest bg-white"
                          maxLength={8}
                        />
                      </div>

                      {error && (
                        <div className="flex items-center space-x-1.5 text-rose-600 text-xs font-semibold bg-rose-50 p-2.5 rounded-lg border border-rose-200">
                          <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      <div className="flex gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setMode('choose');
                            setInputRoomId('');
                            setError('');
                          }}
                          className="flex-1 py-3 px-4 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-xl text-xs sm:text-sm transition-colors flex items-center justify-center space-x-1.5"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Back</span>
                        </button>
                        <button
                          type="submit"
                          disabled={inputRoomId.length < 5}
                          className="flex-1 py-3 px-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold rounded-xl text-xs sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed shadow transition-all"
                        >
                          Join Now
                        </button>
                      </div>
                    </form>
                  </div>
                )}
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
                          <div className="bg-emerald-100/90 text-emerald-900 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-medium max-w-md text-center shadow-sm">
                            {message.content}
                          </div>
                        ) : (
                          <div className="max-w-[85%] sm:max-w-[70%]">
                            {!isSent && (
                              <p className="text-[11px] font-bold text-teal-800 mb-1 px-1 truncate">
                                {message.senderName || 'Anonymous Friend'}
                              </p>
                            )}
                            <div
                              className={`px-4 py-3 rounded-2xl shadow-sm text-sm sm:text-base break-words-anywhere ${
                                isSent
                                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-br-xs'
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
                          </div>
                        )}
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Chat Input Bar */}
                <div className="p-3 sm:p-4 bg-white border-t border-gray-200">
                  <form onSubmit={sendMessage} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      placeholder="Send an anonymous message to room..."
                      className="flex-1 min-w-0 px-4 py-3 text-xs sm:text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 bg-white placeholder-gray-400 transition-all"
                      maxLength={1000}
                    />
                    <button
                      type="submit"
                      disabled={!inputMessage.trim()}
                      className="p-3 sm:px-5 sm:py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all flex-shrink-0 flex items-center space-x-1.5"
                      aria-label="Send message to room"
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

export default PrivateRoom;
