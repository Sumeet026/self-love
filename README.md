# SpeakUp — Anonymous Stories & Real-Time Chat

A modern, confidential web application where people can share untold stories, confessions, and have 1-on-1 conversations anonymously without fear of judgment.

---

## 🌟 Key Features

1. **Anonymous Stories & Confessions Feed** (`/stories`)
   - Post your deepest thoughts without signup or personal identity.
   - Categorize stories with mood tags (*Joyful, Heartbroken, Frustrated, Seeking Advice, Deep Thoughts*).
   - React with empathy (*Sending Love, Warm Hug, You Got This, I Relate*).
   - Post anonymous responses/comments to comfort or advise others.

2. **Real-Time Random Stranger Chat** (`/random-chat`)
   - Instant 1-on-1 text chat pairing with online strangers.
   - Live typing indicators (*"Partner is typing..."*).
   - Disconnection notifications and "Find Someone Else" quick-reconnect.
   - Cancel search at any time.
   - Ephemeral messages (wiped when chat ends).

3. **Private Invite-Only Rooms** (`/private-room`)
   - Create private temporary rooms with 6-character room codes.
   - Share the code with trusted peers.
   - Real-time room participant notifications (*"Someone entered the room"*).
   - One-click room code copying to clipboard.

4. **100% Privacy & Anonymity**
   - Zero signup, no emails, no passwords, no phone numbers.
   - All authors receive randomized fictional codenames (e.g., *Mysterious Soul #1234*, *Secret Keeper #2885*).
   - Encrypted in-transit WebSocket communication.

5. **24/7 Crisis Hotline & Support Integration**
   - Direct, clickable phone helpline (`tel:18002738255`) for mental health crisis support.
   - Direct, clickable email contact (`mailto:support@speakup-anonymous.com`).
   - Interactive Community Guidelines and Privacy Pledge modals.

6. **Fully Mobile-Optimized & Accessible**
   - Responsive slide-out mobile drawer menu.
   - Zero horizontal overflow on mobile screens (tested for 320px–420px mobile viewports).
   - Interactive Toast notifications for all success and error actions.
   - Custom 404 page for missing routes.
   - High-contrast, beautiful gradient glassmorphic UI.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, React Router 6, Tailwind CSS, Lucide React Icons, date-fns
- **Backend**: Node.js, Express, Socket.IO
- **Design**: Modern glassmorphism, gradient accents, responsive flex/grid layouts

---

## 📁 Project Structure

```
├── public/
│   └── favicon.svg             # Vector SVG application favicon
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Header with mobile drawer & live connection pill
│   │   ├── Footer.jsx          # Footer with clickable phone/email, legal modals, dynamic year
│   │   └── StoryCard.jsx       # Story card with reactions & responses
│   ├── context/
│   │   └── AppContext.jsx      # Global state, Socket.IO client & Toast system
│   ├── pages/
│   │   ├── Home.jsx            # Landing page with trust badges & crisis banner
│   │   ├── Stories.jsx         # Anonymous stories feed & creation form
│   │   ├── RandomChat.jsx      # Real-time stranger matching chat
│   │   ├── PrivateRoom.jsx     # Private room creation & joining
│   │   └── NotFound.jsx        # Custom 404 error page
│   ├── App.jsx                 # Routes & dynamic document title manager
│   ├── App.css                 # Global styles, scrollbar & overflow rules
│   └── main.jsx                # Application root entry
├── server/
│   ├── server.js               # Express + Socket.IO server with English name generator
│   └── package.json            # Backend dependencies
├── index.html                  # SEO meta tags, OpenGraph, theme-color & viewport
├── package.json
└── README.md
```

---

## 🚀 Running the Project

### Prerequisites
- Node.js (v18 or higher)
- npm

### 1. Install Dependencies
```bash
# Frontend dependencies
npm install

# Backend dependencies
cd server
npm install
cd ..
```

### 2. Start Both Servers
```bash
# Run both frontend and backend concurrently (cross-platform)
npm run dev

# Or run separately in two terminals:
# Terminal 1: Backend (Port 3001)
npm run server

# Terminal 2: Frontend (Port 5173)
npm run client
```

### 3. Open in Browser
Visit **http://localhost:5173** to use the application.

---

## 🔒 Safety & Community

SpeakUp is committed to safe, supportive human connection. Harassment, threats, and hate speech are strictly prohibited. The platform incorporates peer support ethics and direct access to crisis lifelines.

## 📄 License
MIT License
