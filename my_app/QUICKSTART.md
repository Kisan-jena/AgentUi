# Quick Start Guide

## ✨ What You Have Now

A **production-ready ChatGPT-like SPA** with:

- ✅ Full routing with React Router
- ✅ Sidebar navigation with search
- ✅ Message display with user/AI differentiation
- ✅ Real-time message input
- ✅ Dummy API endpoints (ready to connect to real backend)
- ✅ Type-safe TypeScript
- ✅ Beautiful Tailwind UI

## 🎯 How It Works

### Architecture at a Glance

**1. Single Page Application (SPA)**
- One page with dynamic content
- URL changes when you switch chats: `/c/abc123`, `/c/xyz789`
- No full page reloads

**2. Data Flow**
```
User clicks chat → URL changes → ChatPage loads data → Messages display
```

**3. API Endpoints**
All endpoints start with `api/v1/`
```
GET  /api/v1/chats              → List chats
POST /api/v1/chats              → Create new chat
GET  /api/v1/chats/:id/messages → Get messages
POST /api/v1/chats/:id/messages → Send & get AI response
```

## 🚀 Running the App

```bash
# Terminal is already running
# App is at: http://localhost:5174/
```

### What You Can Do Now (Dummy Data)

1. **Click "New Chat"** → Creates a chat with dummy ID
2. **See Sample Chats** → 3 pre-loaded conversations
3. **Search Chats** → Filter by title
4. **Send Messages** → Gets dummy AI responses
5. **Delete Chats** → Removes from list
6. **Click User Profile** → See settings/logout

## 📁 Key Files Overview

| File | Purpose |
|------|---------|
| `src/App.tsx` | React Router setup |
| `src/api/chatService.ts` | Chat API calls + dummy data |
| `src/pages/ChatPage.tsx` | Individual chat page |
| `src/components/Chat/*.tsx` | Message components |
| `src/components/Sidebar/*.tsx` | Navigation components |
| `src/types/index.ts` | TypeScript definitions |

## 🔧 Making Changes

### Change Dummy Data
Edit: `src/api/chatService.ts`

```typescript
const DUMMY_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv_001',
    user_id: 'user_1',
    title: 'Your chat title',
    // ...
  },
];
```

### Connect Real Backend

1. Update API URL in `src/api/client.ts`:
```typescript
const API_BASE_URL = 'https://your-backend.com/api/v1';
```

2. The app will try the real API first, then fall back to dummy data

### Add New Component

1. Create file in `src/components/`
2. Import & use in parent component
3. Components follow single responsibility principle

## 🎨 Customizing UI

Edit Tailwind classes in component files:
```tsx
// Change sidebar color
className="bg-slate-900 text-white"  // Change to bg-blue-900, bg-gray-900, etc

// Change primary button color  
className="bg-blue-600 hover:bg-blue-700"  // Change to red, green, etc
```

## 📊 Component Structure

```
Sidebar
├─ New Chat Button → Creates chat → Navigates to /c/:id
├─ Search Bar → Filters chats
├─ Chat List
│  └─ Each Chat Item → Click → Navigate to chat
└─ Profile Section → User info & logout

Chat Page
├─ Header → Chat title & settings
├─ Message List → Scrollable messages
│  ├─ User message (right side, blue)
│  └─ AI message (left side, gray)
└─ Input Box → Type & send message
```

## 🔄 Common Tasks

### Add a new message type
Edit `src/types/index.ts` and update Message interface

### Change colors
Search & replace Tailwind classes:
- `bg-slate-*` → sidebar background
- `bg-blue-*` → primary actions
- `text-slate-*` → text colors

### Handle errors better
Edit `src/api/chatService.ts` - Add error handling in try/catch blocks

## 🚨 Important Notes

1. **This is frontend only** - No backend included
2. **Dummy data resets** - On page reload, dummy conversations reset
3. **No database** - Messages only live in memory
4. **Type safety enabled** - Use TypeScript for best experience

## 🔌 When Ready to Connect Backend

1. Make sure your backend has these endpoints:
   - `GET /api/v1/chats`
   - `POST /api/v1/chats`
   - `GET /api/v1/chats/:id/messages`
   - `POST /api/v1/chats/:id/messages`
   - `GET /api/v1/user`

2. Update `API_BASE_URL` in `src/api/client.ts`

3. Remove dummy data fallbacks from service files

4. That's it! The app will work with your backend

## 📚 File-by-File Purpose

- **App.tsx** → Router + route definitions
- **main.tsx** → Entry point, renders App
- **types/index.ts** → All TypeScript interfaces
- **api/client.ts** → Axios setup
- **api/chatService.ts** → Chat API logic + dummy data
- **api/userService.ts** → User API logic + dummy data
- **layouts/ChatLayout.tsx** → Sidebar + main area layout
- **pages/ChatPage.tsx** → Individual chat page logic
- **pages/HomePage.tsx** → Landing/home page
- **components/Chat/** → Message-related components
- **components/Sidebar/** → Navigation-related components

## 🎯 What Happens When You...

### Click "New Chat"
1. `handleNewChat()` calls `chatService.createConversation()`
2. Gets back new Conversation object
3. Navigate to `/c/{newId}`
4. ChatPage loads with empty messages
5. Input box ready for typing

### Send a Message
1. Textarea value passed to `onSend()`
2. `chatService.sendMessage(chatId, message)`
3. Creates user message object
4. Gets AI response from service
5. Both added to state
6. MessageList auto-scrolls

### Search Chats
1. Type in search input
2. `ChatList` filters based on title/preview
3. List updates in real-time
4. Can click filtered result

## 💾 Remember

- The app works **completely offline** with dummy data
- Perfect for **development & prototyping**
- Easy to **swap to real backend**
- **Fully typed** with TypeScript
- **Production-ready** component structure

## ✅ Next Steps

1. ✨ Test the app at `http://localhost:5174/`
2. 🤖 Try creating chats and sending messages
3. 🔄 Read `ARCHITECTURE.md` for deep dive
4. 🔌 When ready, connect your real backend
5. 🚀 Deploy!

---

**You now have a fully functional ChatGPT-like frontend!** 🎉
