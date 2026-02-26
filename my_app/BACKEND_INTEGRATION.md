# Backend Integration Guide

This guide explains how to connect this frontend to your real backend API.

## 🔄 Converting from Dummy to Real Backend

### Step 1: Update API Base URL

**File:** `src/api/client.ts`

```typescript
// Change this line
const API_BASE_URL = 'http://localhost:3000/api/v1';  // Your backend URL

// Or use environment variables
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';
```

### Step 2: Add Environment Variables

**Create file:** `.env` (in project root)

```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_APP_NAME=ChatGPT Clone
```

**Use in code:**
```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL;
const APP_NAME = import.meta.env.VITE_APP_NAME;
```

### Step 3: Remove Dummy Data Fallbacks

**File:** `src/api/chatService.ts`

**Current (with fallback):**
```typescript
export const chatService = {
  async getConversations(): Promise<Conversation[]> {
    try {
      const response = await apiClient.get('/chats');
      return response.data;
    } catch (error) {
      // Remove these lines ↓
      console.log('Using dummy data for conversations');
      return DUMMY_CONVERSATIONS;  // ← DELETE
    }
  },
}
```

**After (real backend only):**
```typescript
export const chatService = {
  async getConversations(): Promise<Conversation[]> {
    const response = await apiClient.get('/chats');
    return response.data;
  },
}
```

---

## 📋 Backend API Requirements

Your backend must implement these endpoints with **exact** response formats:

### Authentication (Optional but Recommended)

```typescript
POST /api/v1/auth/login
Request:  { email: string; password: string }
Response: { token: string; user: User }

POST /api/v1/auth/logout
```

Add to `src/api/client.ts`:
```typescript
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Conversations Endpoints

#### 1. List All Conversations
```typescript
GET /api/v1/chats

Response: Conversation[]
```

**Example Response:**
```json
[
  {
    "id": "conv_001",
    "user_id": "user_1",
    "title": "React Questions",
    "preview": "How do I manage state in React?",
    "created_at": "2025-02-23T10:00:00Z",
    "updated_at": "2025-02-23T10:30:00Z"
  }
]
```

#### 2. Create New Conversation
```typescript
POST /api/v1/chats

Request:  { title?: string }
Response: Conversation
```

**Example:**
```json
// Request
{ "title": "My New Chat" }

// Response
{
  "id": "conv_123",
  "user_id": "user_1",
  "title": "My New Chat",
  "created_at": "2025-02-23T10:45:00Z",
  "updated_at": "2025-02-23T10:45:00Z"
}
```

#### 3. Get Conversation Details
```typescript
GET /api/v1/chats/:id

Response: Conversation | null
```

#### 4. Delete Conversation
```typescript
DELETE /api/v1/chats/:id

Response: { success: boolean }
```

#### 5. Search Conversations
```typescript
GET /api/v1/chats?search=query

Response: Conversation[]
```

### Messages Endpoints

#### 1. Get All Messages in Conversation
```typescript
GET /api/v1/chats/:id/messages

Response: Message[]
```

**Example Response:**
```json
[
  {
    "id": "msg_001",
    "conversation_id": "conv_001",
    "role": "user",
    "content": "How do I manage state in React?",
    "timestamp": "2025-02-23T10:00:00Z"
  },
  {
    "id": "msg_002",
    "conversation_id": "conv_001",
    "role": "assistant",
    "content": "You can use useState hook for state management...",
    "timestamp": "2025-02-23T10:01:00Z"
  }
]
```

#### 2. Send Message & Get AI Response
```typescript
POST /api/v1/chats/:id/messages

Request:  { content: string }
Response: ChatResponse
```

**Request Example:**
```json
{
  "content": "What is a React hook?"
}
```

**Response Example:**
```json
{
  "message": {
    "id": "msg_003",
    "conversation_id": "conv_001",
    "role": "assistant",
    "content": "A React hook is a special function that allows...",
    "timestamp": "2025-02-23T10:02:00Z"
  },
  "conversation_id": "conv_001"
}
```

### User Endpoints

#### 1. Get Current User
```typescript
GET /api/v1/user

Response: User (requires auth)
```

**Example Response:**
```json
{
  "id": "user_1",
  "name": "John Doe",
  "email": "john@example.com",
  "avatar": "https://example.com/avatar.jpg"
}
```

#### 2. Logout
```typescript
POST /api/v1/user/logout

Response: { success: boolean }
```

---

## 🔐 Adding Authentication

### 1. Create Auth Service

**Create file:** `src/api/authService.ts`

```typescript
import apiClient from './client';
import type { User } from '../types';

export const authService = {
  async login(email: string, password: string) {
    const response = await apiClient.post('/auth/login', { email, password });
    const { token, user } = response.data;
    localStorage.setItem('auth_token', token);
    return user;
  },

  async logout() {
    await apiClient.post('/auth/logout');
    localStorage.removeItem('auth_token');
  },

  getToken() {
    return localStorage.getItem('auth_token');
  },
};
```

### 2. Add Auth Interceptor

**File:** `src/api/client.ts`

```typescript
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

---

## 🚀 Real-time Features (Advanced)

### WebSocket for Streaming Responses

**File:** `src/api/chatService.ts`

```typescript
import { useEffect, useState } from 'react';

export function useStreamMessage(chatId: string, message: string) {
  const [response, setResponse] = useState('');

  useEffect(() => {
    const ws = new WebSocket(
      `wss://your-backend.com/api/v1/chats/${chatId}/stream`
    );

    ws.onopen = () => {
      ws.send(JSON.stringify({ content: message }));
    };

    ws.onmessage = (e) => {
      const chunk = JSON.parse(e.data);
      setResponse((prev) => prev + chunk.content);
    };

    ws.onclose = () => {
      // Save complete message
    };

    return () => ws.close();
  }, [chatId, message]);

  return response;
}
```

Use in ChatPage:
```typescript
const streamingResponse = useStreamMessage(chatId, userMessage);
```

---

## 🛠️ Error Handling

### Enhanced Error Handling

**File:** `src/api/client.ts`

```typescript
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'An error occurred';

    if (error.response?.status === 400) {
      console.error('Bad request:', message);
    } else if (error.response?.status === 401) {
      // Handle auth error
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    } else if (error.response?.status === 500) {
      console.error('Server error:', message);
    }

    return Promise.reject(error);
  }
);
```

---

## 📦 Backend Implementation Example (Node.js/Express)

Here's a minimal backend example:

```javascript
// server.js
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory storage (replace with database)
const conversations = [];
const messages = [];

// Get all chats
app.get('/api/v1/chats', (req, res) => {
  res.json(conversations);
});

// Create chat
app.post('/api/v1/chats', (req, res) => {
  const conv = {
    id: `conv_${Date.now()}`,
    user_id: 'user_1',
    title: req.body.title || 'New Chat',
    created_at: new Date().toISOString(),
  };
  conversations.push(conv);
  res.json(conv);
});

// Get messages
app.get('/api/v1/chats/:id/messages', (req, res) => {
  const msgs = messages.filter((m) => m.conversation_id === req.params.id);
  res.json(msgs);
});

// Send message
app.post('/api/v1/chats/:id/messages', (req, res) => {
  const userMsg = {
    id: `msg_${Date.now()}`,
    conversation_id: req.params.id,
    role: 'user',
    content: req.body.content,
    timestamp: new Date().toISOString(),
  };

  const aiMsg = {
    id: `msg_${Date.now() + 1}`,
    conversation_id: req.params.id,
    role: 'assistant',
    content: 'AI response goes here',
    timestamp: new Date().toISOString(),
  };

  messages.push(userMsg, aiMsg);

  res.json({
    message: aiMsg,
    conversation_id: req.params.id,
  });
});

app.listen(3000, () => console.log('Server running on port 3000'));
```

---

## 📝 Migration Checklist

- [ ] Update API base URL
- [ ] Create backend API endpoints
- [ ] Add authentication (if needed)
- [ ] Remove dummy data fallbacks
- [ ] Test each endpoint
- [ ] Add error handling
- [ ] Handle loading states
- [ ] Add request timeouts
- [ ] Implement rate limiting
- [ ] Add logging
- [ ] Deploy backend
- [ ] Deploy frontend
- [ ] Test end-to-end

---

## 🎯 Testing Your Integration

```typescript
// In browser console
(async () => {
  const chats = await fetch('http://localhost:3000/api/v1/chats')
    .then(r => r.json());
  console.log(chats);
})();
```

---

## 🚀 You're Ready!

Once your backend is ready:
1. Update API URL
2. Test endpoints
3. Remove dummy fallbacks
4. Deploy!

The frontend will work seamlessly with any backend following this API contract.
