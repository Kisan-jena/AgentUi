# ChatGPT-Like SPA Architecture

This is a production-ready ChatGPT-like Single Page Application (SPA) built with React, TypeScript, Tailwind CSS, and Vite.

## 🏗️ Architecture Overview

### Folder Structure

```
src/
├── api/                    # API service layer with dummy endpoints
│   ├── client.ts          # Axios client configuration
│   ├── chatService.ts     # Chat/Conversation API calls (api/v1/chats)
│   └── userService.ts     # User API calls (api/v1/user)
├── components/
│   ├── Chat/              # Chat display components
│   │   ├── ChatAreaHeader.tsx    # Chat header with title
│   │   ├── InputBox.tsx          # Message input textarea + send button
│   │   ├── MessageBubble.tsx     # Individual message display
│   │   └── MessageList.tsx       # Messages container with auto-scroll
│   ├── Sidebar/           # Navigation components
│   │   ├── ChatItem.tsx         # Single chat list item
│   │   ├── ChatList.tsx         # Chat list with search
│   │   ├── ProfileSection.tsx   # User profile dropdown
│   │   └── Sidebar.tsx          # Main sidebar container
│   ├── ChatArea.tsx       # (Placeholder - use pages/ChatPage instead)
│   └── Sidebar.tsx        # (Placeholder - use components/Sidebar)
├── layouts/
│   └── ChatLayout.tsx     # Main layout with sidebar + outlet
├── pages/
│   ├── ChatPage.tsx       # Single chat conversation page
│   └── HomePage.tsx       # Landing page
├── types/
│   └── index.ts           # TypeScript type definitions
├── App.tsx                # Router configuration
├── main.tsx               # App entry point
└── global.css             # Global styles + Tailwind
```

## 🧠 Type Definitions

```typescript
// Message in a conversation
interface Message {
  id: string;
  conversation_id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

// Conversation/Chat
interface Conversation {
  id: string;
  user_id: string;
  title: string;
  preview?: string;
  created_at: string;
  updated_at?: string;
}

// Current user
interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}
```

## 🔌 API Endpoints (Dummy)

All endpoints follow the pattern: `api/v1/*`

### Conversations
- `GET /api/v1/chats` - List all conversations
- `POST /api/v1/chats` - Create new chat
- `GET /api/v1/chats/:id` - Get conversation details
- `DELETE /api/v1/chats/:id` - Delete conversation
- `GET /api/v1/chats?search=query` - Search conversations

### Messages
- `GET /api/v1/chats/:id/messages` - Get all messages in conversation
- `POST /api/v1/chats/:id/messages` - Send message and get AI response

### User
- `GET /api/v1/user` - Get current user profile
- `POST /api/v1/user/logout` - Logout user

## 🚀 Features

✅ **Single Page Application (SPA)**
- No full page reloads
- Seamless navigation between chats
- Only URL and data change

✅ **Smart Navigation**
- `/` - Landing page / Home
- `/c/:chatId` - Individual chat page
- Sidebar always visible
- Auto-scroll to latest messages

✅ **Sidebar Features**
- **New Chat** button to create conversations
- **Search** to filter chats by title or preview
- **Chat List** showing all conversations with previews
- **Profile Section** with user info and logout

✅ **Chat Features**
- **Message Display** with user vs AI differentiation
- **Input Box** with Enter to send, Shift+Enter for newline
- **Auto-scroll** to latest message
- **Typing indicator** when sending
- **Timestamps** on each message

✅ **Dummy Offline Mode**
- Works without backend
- Pre-loaded sample conversations
- Simulated AI responses
- Perfect for development/prototyping

## 📊 Component Hierarchy

```
<App>
  <BrowserRouter>
    <Routes>
      <ChatLayout>
        <Sidebar />
        <Outlet />
          └─ <HomePage /> (at /)
          └─ <ChatPage /> (at /c/:chatId)
              ├─ <ChatAreaHeader />
              ├─ <MessageList>
              │   ├─ <MessageBubble /> (user)
              │   ├─ <MessageBubble /> (assistant)
              │   └─ ...
              └─ <InputBox />
```

## 🔄 Data Flow

### Creating a New Chat
1. User clicks "New Chat" button in Sidebar
2. `chatService.createConversation()` is called
3. Get back `Conversation` object with new ID
4. Navigate to `/c/{newId}`
5. `ChatPage` loads with empty message list
6. User can start typing

### Sending a Message
1. User types message and presses Enter
2. Message is passed to `chatService.sendMessage(chatId, content)`
3. User message is added to local state
4. AI response API is called
5. Response is added to messages
6. MessageList auto-scrolls to show new messages

### Loading a Chat
1. URL changes to `/c/:chatId`
2. ChatPage component loads
3. `chatService.getMessages(chatId)` fetches all messages
4. Messages are displayed in MessageList
5. If new messages arrive, they auto-scroll into view

## 🛠️ How to Integrate Real Backend

### Step 1: Update API Client

```typescript
// src/api/client.ts
const API_BASE_URL = 'https://your-api.com/api/v1';
```

### Step 2: Remove Dummy Data

In `chatService.ts` and `userService.ts`, remove the dummy data and keep only the actual API calls:

```typescript
// Before
try {
  const response = await apiClient.get('/chats');
  return response.data;
} catch (error) {
  return DUMMY_CONVERSATIONS;  // Remove this line
}

// After
const response = await apiClient.get('/chats');
return response.data;
```

### Step 3: Add Authentication

```typescript
// src/api/client.ts
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

## 🎨 Styling

- **Tailwind CSS v4** for styling
- **Slate colors** for dark theme
- **Blue accents** for primary actions
- **Responsive design** with flexbox
- **Animations** for message entrance and loading states

## 📦 Dependencies

- **React 19** - UI framework
- **React Router v7** - SPA routing
- **Axios** - HTTP client
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Vite** - Build tool

## 🚀 Development

```bash
# Install dependencies
bun install

# Start dev server
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview

# Lint code
bun run lint
```

## 🔐 Security Best Practices (When Using Real Backend)

1. Store auth tokens in `httpOnly` cookies
2. Add CSRF protection
3. Validate all user input
4. Sanitize message content
5. Rate limit API calls
6. Add request timeouts
7. Implement proper error handling
8. Add loading indicators for UX

## 📝 Next Steps

1. **Connect to Real Backend** - Replace dummy API with your backend
2. **Add Authentication** - Implement login/signup
3. **Add Streaming** - For real-time AI responses (like ChatGPT typing)
4. **Add Persistence** - Save chats to database
5. **Add Features**:
   - Chat renaming
   - Export conversations
   - Sharing chats
   - File uploads
   - Code syntax highlighting

## 💡 Tips

- The app uses `localStorage` implicitly through the dummy API
- Messages are auto-scrolled to latest via `useRef` and `useEffect`
- TypeScript is configured with strict mode for type safety
- Component structure follows feature-based organization
- Each component has a single responsibility

---

**Built with ❤️ for production-ready ChatGPT-like applications**
