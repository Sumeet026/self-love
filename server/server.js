import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const httpServer = createServer(app);
const allowedOrigins = (origin) =>
  !origin ||
  /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(origin);

const io = new Server(httpServer, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"]
  }
});

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

// Force HTTPS in production environments
if (process.env.NODE_ENV === 'production') {
  app.use((req, res, next) => {
    if (req.header('x-forwarded-proto') !== 'https') {
      res.redirect(`https://${req.header('host')}${req.url}`);
    } else {
      next();
    }
  });
}

// In-memory rate limiting and anti-spam protection
const ipRateLimits = new Map();
const socketLastMessage = new Map();

const rateLimitStories = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 5 * 60 * 1000; // 5 minutes
  const maxRequests = 8; // Max 8 stories per 5 minutes

  const tracker = ipRateLimits.get(ip) || { count: 0, resetAt: now + windowMs };

  if (now > tracker.resetAt) {
    tracker.count = 1;
    tracker.resetAt = now + windowMs;
  } else {
    tracker.count++;
  }

  ipRateLimits.set(ip, tracker);

  if (tracker.count > maxRequests) {
    return res.status(429).json({
      error: 'You are sharing stories too quickly. Please pause and try again in a few minutes.'
    });
  }

  next();
};

// In-memory storage (replace with MongoDB in production)
let stories = [];
let waitingUsers = [];
let activeChats = new Map();

// Generate random anonymous names
const anonymousNames = [
  'Mysterious Soul', 'Silent Friend', 'Unknown Traveler', 'Quiet Heart',
  'Anonymous Writer', 'Hidden Wanderer', 'Secret Companion', 'Nameless Soul',
  'Faceless Friend', 'Invisible Voice', 'Behind the Mask', 'Silent Partner',
  'Lost Stranger', 'Midnight Thinker', 'Lone Wolf', 'Dream Walker',
  'Shadow Figure', 'Night Owl', 'Secret Keeper', 'Wandering Mind'
];

function getRandomName() {
  return anonymousNames[Math.floor(Math.random() * anonymousNames.length)] + ' #' + Math.floor(Math.random() * 9999);
}

// API Routes
app.get('/api/stories', (req, res) => {
  res.json(stories.slice().reverse().slice(0, 50)); // Latest 50 stories
});

app.post('/api/stories', rateLimitStories, (req, res) => {
  const { content, mood, honeypot } = req.body;

  // Anti-bot honeypot trap: bots fill in hidden fields
  if (honeypot) {
    return res.status(400).json({ error: 'Bot submission detected.' });
  }

  if (!content || typeof content !== 'string') {
    return res.status(400).json({ error: 'Content is required.' });
  }

  const trimmed = content.trim();

  if (trimmed.length < 10) {
    return res.status(400).json({ error: 'Story must be at least 10 characters long.' });
  }

  if (trimmed.length > 1000) {
    return res.status(400).json({ error: 'Story exceeds 1000 characters limit.' });
  }

  const validMoods = ['happy', 'sad', 'angry', 'confused', 'neutral'];
  const sanitizedMood = validMoods.includes(mood) ? mood : 'neutral';

  const story = {
    id: uuidv4(),
    content: trimmed,
    mood: sanitizedMood,
    author: getRandomName(),
    timestamp: new Date().toISOString(),
    reactions: {
      heart: 0,
      hug: 0,
      support: 0,
      relate: 0
    },
    comments: []
  };

  stories.push(story);

  // Broadcast new story to all connected clients
  io.emit('new-story', story);

  res.status(201).json(story);
});

app.post('/api/stories/:id/react', (req, res) => {
  const { id } = req.params;
  const { reaction } = req.body;

  const validReactions = ['heart', 'hug', 'support', 'relate'];
  if (!validReactions.includes(reaction)) {
    return res.status(400).json({ error: 'Invalid reaction type' });
  }

  const story = stories.find(s => s.id === id);

  if (!story) {
    return res.status(404).json({ error: 'Story not found' });
  }

  story.reactions[reaction]++;
  io.emit('story-updated', story);
  res.json(story);
});

app.post('/api/stories/:id/comment', (req, res) => {
  const { id } = req.params;
  const { content, honeypot } = req.body;

  if (honeypot) {
    return res.status(400).json({ error: 'Bot detected.' });
  }

  if (!content || typeof content !== 'string' || content.trim().length === 0) {
    return res.status(400).json({ error: 'Comment cannot be empty.' });
  }

  const trimmed = content.trim().slice(0, 400);

  const story = stories.find(s => s.id === id);

  if (!story) {
    return res.status(404).json({ error: 'Story not found' });
  }

  const comment = {
    id: uuidv4(),
    content: trimmed,
    author: getRandomName(),
    timestamp: new Date().toISOString()
  };

  story.comments.push(comment);
  io.emit('story-updated', story);
  res.json(comment);
});

// Socket.IO handlers
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Random chat matching
  socket.on('find-stranger', () => {
    const userId = socket.id;

    if (waitingUsers.length > 0) {
      // Match with waiting user
      const partnerId = waitingUsers.shift();
      const roomId = uuidv4();

      // Join both users to room
      socket.join(roomId);
      io.sockets.sockets.get(partnerId)?.join(roomId);

      // Store active chat
      activeChats.set(userId, { roomId, partnerId });
      activeChats.set(partnerId, { roomId, partnerId: userId });

      // Notify both users
      io.to(roomId).emit('chat-matched', {
        roomId,
        partnerName: getRandomName()
      });

      console.log(`Matched ${userId} with ${partnerId} in room ${roomId}`);
    } else {
      // Add to waiting list if not already there
      if (!waitingUsers.includes(userId)) {
        waitingUsers.push(userId);
      }
      socket.emit('waiting-for-match');
      console.log(`${userId} is waiting for match`);
    }
  });

  // Cancel search for stranger
  socket.on('cancel-search', () => {
    const waitingIndex = waitingUsers.indexOf(socket.id);
    if (waitingIndex > -1) {
      waitingUsers.splice(waitingIndex, 1);
      console.log(`${socket.id} cancelled search`);
    }
    socket.emit('search-cancelled');
  });

  // Send message in random chat
  socket.on('send-message', (data) => {
    const userChat = activeChats.get(socket.id);
    const now = Date.now();
    const lastSent = socketLastMessage.get(socket.id) || 0;

    // Prevent rapid automated spam (min 350ms between messages)
    if (now - lastSent < 350) {
      return;
    }
    socketLastMessage.set(socket.id, now);

    if (userChat && data && data.content && data.content.trim()) {
      const trimmedContent = data.content.trim().slice(0, 1000);
      const message = {
        id: uuidv4(),
        content: trimmedContent,
        timestamp: new Date().toISOString(),
        sender: socket.id
      };

      io.to(userChat.roomId).emit('receive-message', message);
    }
  });

  // Private room
  socket.on('create-room', (callback) => {
    const roomId = Math.random().toString(36).substring(2, 8).toUpperCase();
    socket.join(roomId);
    callback({ roomId });
  });

  socket.on('join-room', (data, callback) => {
    const { roomId } = data;
    const room = io.sockets.adapter.rooms.get(roomId);

    if (!room) {
      callback({ error: 'Room not found' });
      return;
    }

    if (room.size >= 10) {
      callback({ error: 'Room is full' });
      return;
    }

    socket.join(roomId);
    socket.to(roomId).emit('user-joined', {
      userName: getRandomName()
    });

    callback({ success: true, roomId });
  });

  socket.on('room-message', (data) => {
    const { roomId, content } = data;

    const message = {
      id: uuidv4(),
      content,
      timestamp: new Date().toISOString(),
      sender: socket.id,
      senderName: getRandomName()
    };

    io.to(roomId).emit('room-message-received', message);
  });

  // Leave private room
  socket.on('leave-room', (data) => {
    const { roomId } = data || {};
    if (roomId) {
      socket.to(roomId).emit('user-left', {
        userName: 'A participant'
      });
      socket.leave(roomId);
      console.log(`${socket.id} left room ${roomId}`);
    }
  });

  // Typing indicators
  socket.on('typing', (data) => {
    const userChat = activeChats.get(socket.id);
    if (userChat) {
      socket.to(userChat.roomId).emit('partner-typing');
    }
  });

  socket.on('stop-typing', (data) => {
    const userChat = activeChats.get(socket.id);
    if (userChat) {
      socket.to(userChat.roomId).emit('partner-stop-typing');
    }
  });

  // End chat
  socket.on('end-chat', () => {
    const userChat = activeChats.get(socket.id);

    if (userChat) {
      socket.to(userChat.roomId).emit('partner-left');
      socket.leave(userChat.roomId);

      // Clean up
      activeChats.delete(socket.id);
      activeChats.delete(userChat.partnerId);
    }
  });

  // Disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);

    // Remove from waiting list
    const waitingIndex = waitingUsers.indexOf(socket.id);
    if (waitingIndex > -1) {
      waitingUsers.splice(waitingIndex, 1);
    }

    // Notify partner if in active chat
    const userChat = activeChats.get(socket.id);
    if (userChat) {
      socket.to(userChat.roomId).emit('partner-left');
      activeChats.delete(socket.id);
      activeChats.delete(userChat.partnerId);
    }
  });
});

const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Socket.IO is ready for connections`);
});
