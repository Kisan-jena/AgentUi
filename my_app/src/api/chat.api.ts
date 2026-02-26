import type { Conversation, Message, SendMessageResponse } from '../types/chat.types';

// ---------------------------------------------------------------------------
// Dummy data — mirrors real api/v1 endpoints
// ---------------------------------------------------------------------------

const markdownContent = `# 🚀 Responsive Markdown Demo

> A clean, professional, **mobile‑friendly Markdown layout** you can use anywhere (GitHub, docs, notes, README, etc.)

---

## 📑 Table of Contents

* [About](#about)
* [Features](#features)
* [Quick Start](#quick-start)
* [Code Example](#code-example)
* [Cards Section](#cards-section)
* [Tips](#tips)
* [Footer](#footer)

---

## 🧠 About

This is a **fully structured Markdown template** designed to look good on:

* 📱 Mobile
* 💻 Laptop/Desktop
* 🖥️ Large Screens
* 📄 GitHub README
* 📝 Documentation sites

Markdown is inherently responsive — layout adapts automatically.

---

## ✨ Features

✅ Clean typography
✅ Sections & anchors
✅ Callouts & quotes
✅ Tables
✅ Code blocks
✅ Emoji support
✅ Works everywhere Markdown is supported

---

## ⚡ Quick Start

1. Copy this template
2. Paste into your \`.md\` file
3. Edit content
4. Publish 🚀

---

## 💻 Code Example

\`\`\`python
# Example Python function

def greet(name: str) -> str:
    return f"Hello, {name}! 👋"

print(greet("Developer"))
\`\`\`

---

## 🧩 Cards Section

### 🔹 Card 1 — Project Info

**Name:** Awesome Project
**Version:** 1.0.0
**Status:** Active 🟢

---

### 🔹 Card 2 — Tech Stack

* Python 🐍
* JavaScript ⚡
* React ⚛️
* Node.js 🌿

---

### 🔹 Card 3 — Links

* 🌐 Website: [https://example.com](https://example.com)
* 📦 Repo: [https://github.com/example](https://github.com/example)
* 📧 Email: [hello@example.com](mailto:hello@example.com)

---

## 📊 Sample Table

| Feature        | Supported | Notes            |
| -------------- | --------- | ---------------- |
| Mobile View    | ✅         | Fully responsive |
| Dark Mode      | ✅         | Platform-based   |
| GitHub Ready   | ✅         | Yes              |
| Print Friendly | ✅         | Clean layout     |

---

## 💡 Tips

> 🔥 Use headings properly for automatic navigation.
>
> 📌 Keep lines short for better mobile readability.
>
> 🎯 Use lists instead of long paragraphs.

---

## 🏁 Footer

**Made with ❤️ using Markdown**

© 2026 Your Name — All rights reserved`;

const DUMMY_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv_001',
    user_id: 'user_1',
    title: 'React Best Practices',
    preview: 'How do I structure a large React app...',
    created_at: new Date(Date.now() - 3_600_000).toISOString(),
    updated_at: new Date(Date.now() - 1_800_000).toISOString(),
  },
  {
    id: 'conv_002',
    user_id: 'user_1',
    title: 'TypeScript Guide',
    preview: 'Can you explain generics in TypeScript?',
    created_at: new Date(Date.now() - 7_200_000).toISOString(),
    updated_at: new Date(Date.now() - 3_600_000).toISOString(),
  },
  {
    id: 'conv_003',
    user_id: 'user_1',
    title: 'Next.js Tutorial',
    preview: 'What are the benefits of using Next.js?',
    created_at: new Date(Date.now() - 86_400_000).toISOString(),
    updated_at: new Date(Date.now() - 43_200_000).toISOString(),
  },
  {
    id: 'conv_demo_1',
    user_id: 'user_1',
    title: 'Demo - Markdown 1',
    preview: 'A clean, professional, mobile‑friendly Markdown layout...',
    created_at: new Date(Date.now() - 172_800_000).toISOString(),
    updated_at: new Date(Date.now() - 172_800_000).toISOString(),
  },
  {
    id: 'conv_demo_2',
    user_id: 'user_1',
    title: 'Demo - Markdown 2',
    preview: 'A clean, professional, mobile‑friendly Markdown layout...',
    created_at: new Date(Date.now() - 259_200_000).toISOString(),
    updated_at: new Date(Date.now() - 259_200_000).toISOString(),
  },
  {
    id: 'conv_demo_3',
    user_id: 'user_1',
    title: 'Demo - Markdown 3',
    preview: 'A clean, professional, mobile‑friendly Markdown layout...',
    created_at: new Date(Date.now() - 345_600_000).toISOString(),
    updated_at: new Date(Date.now() - 345_600_000).toISOString(),
  },
  {
    id: 'conv_demo_4',
    user_id: 'user_1',
    title: 'Demo - Markdown 4',
    preview: 'A clean, professional, mobile‑friendly Markdown layout...',
    created_at: new Date(Date.now() - 432_000_000).toISOString(),
    updated_at: new Date(Date.now() - 432_000_000).toISOString(),
  },
];

const DUMMY_MESSAGES: Record<string, Message[]> = {
  conv_001: [
    {
      id: 'msg_001',
      conversation_id: 'conv_001',
      role: 'user',
      content: 'How do I structure a large React app?',
      timestamp: new Date(Date.now() - 3_600_000).toISOString(),
    },
    {
      id: 'msg_002',
      conversation_id: 'conv_001',
      role: 'assistant',
      content:
        'For large React applications, consider:\n\n1. **Component-based structure** – organise by features\n2. **State management** – use Redux, Zustand, or Context API\n3. **Routing** – implement with React Router\n4. **Code splitting** – lazy-load components\n5. **Type safety** – use TypeScript\n\nThis keeps your codebase scalable and maintainable.',
      timestamp: new Date(Date.now() - 3_595_000).toISOString(),
    },
  ],
  conv_002: [
    {
      id: 'msg_011',
      conversation_id: 'conv_002',
      role: 'user',
      content: 'Can you explain generics in TypeScript?',
      timestamp: new Date(Date.now() - 7_200_000).toISOString(),
    },
    {
      id: 'msg_012',
      conversation_id: 'conv_002',
      role: 'assistant',
      content:
        'Generics allow you to write flexible, reusable code:\n\n```typescript\nfunction identity<T>(arg: T): T {\n  return arg;\n}\n\nconst result = identity<string>("hello");\n```\n\nGenerics make your code type-safe while remaining flexible.',
      timestamp: new Date(Date.now() - 7_195_000).toISOString(),
    },
  ],
  conv_003: [
    {
      id: 'msg_021',
      conversation_id: 'conv_003',
      role: 'user',
      content: 'What are the benefits of using Next.js?',
      timestamp: new Date(Date.now() - 86_400_000).toISOString(),
    },
    {
      id: 'msg_022',
      conversation_id: 'conv_003',
      role: 'assistant',
      content:
        'Next.js benefits:\n\n✅ **SSR/SSG** – server-side rendering & static generation\n✅ **API routes** – built-in backend\n✅ **Image optimisation** – automatic image optimisation\n✅ **Fast refresh** – hot module reloading\n✅ **SEO friendly** – great for search engines',
      timestamp: new Date(Date.now() - 86_395_000).toISOString(),
    },
  ],
  conv_demo_1: [
    {
      id: 'demo_msg_1_user',
      conversation_id: 'conv_demo_1',
      role: 'user',
      content: 'Show me an example markdown template',
      timestamp: new Date(Date.now() - 172_800_000).toISOString(),
    },
    {
      id: 'demo_msg_1_ai',
      conversation_id: 'conv_demo_1',
      role: 'assistant',
      content: markdownContent,
      timestamp: new Date(Date.now() - 172_799_000).toISOString(),
    },
  ],
  conv_demo_2: [
    {
      id: 'demo_msg_2_user',
      conversation_id: 'conv_demo_2',
      role: 'user',
      content: 'Can you show markdown rendering?',
      timestamp: new Date(Date.now() - 259_200_000).toISOString(),
    },
    {
      id: 'demo_msg_2_ai',
      conversation_id: 'conv_demo_2',
      role: 'assistant',
      content: markdownContent,
      timestamp: new Date(Date.now() - 259_199_000).toISOString(),
    },
  ],
  conv_demo_3: [
    {
      id: 'demo_msg_3_user',
      conversation_id: 'conv_demo_3',
      role: 'user',
      content: 'Demo markdown with syntax highlighting',
      timestamp: new Date(Date.now() - 345_600_000).toISOString(),
    },
    {
      id: 'demo_msg_3_ai',
      conversation_id: 'conv_demo_3',
      role: 'assistant',
      content: markdownContent,
      timestamp: new Date(Date.now() - 345_599_000).toISOString(),
    },
  ],
  conv_demo_4: [
    {
      id: 'demo_msg_4_user',
      conversation_id: 'conv_demo_4',
      role: 'user',
      content: 'Test markdown rendering features',
      timestamp: new Date(Date.now() - 432_000_000).toISOString(),
    },
    {
      id: 'demo_msg_4_ai',
      conversation_id: 'conv_demo_4',
      role: 'assistant',
      content: markdownContent,
      timestamp: new Date(Date.now() - 431_999_000).toISOString(),
    },
  ],
};

// In-memory store so new chats/messages persist during the session
let conversations: Conversation[] = [...DUMMY_CONVERSATIONS];
const messages: Record<string, Message[]> = { ...DUMMY_MESSAGES };

// Helper: simulate network latency
const delay = (ms = 300) => new Promise<void>((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------
// GET  /api/v1/chats
// ---------------------------------------------------------------------------
export async function getConversations(): Promise<Conversation[]> {
  await delay();
  return conversations.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

// ---------------------------------------------------------------------------
// GET  /api/v1/chats/:id
// ---------------------------------------------------------------------------
export async function getConversation(id: string): Promise<Conversation | null> {
  await delay(150);
  return conversations.find((c) => c.id === id) ?? null;
}

// ---------------------------------------------------------------------------
// POST /api/v1/chats
// ---------------------------------------------------------------------------
export async function createConversation(title?: string): Promise<Conversation> {
  await delay(200);
  const conv: Conversation = {
    id: `conv_${Date.now()}`,
    user_id: 'user_1',
    title: title ?? 'New Chat',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  conversations = [conv, ...conversations];
  messages[conv.id] = [];
  return conv;
}

// ---------------------------------------------------------------------------
// DELETE /api/v1/chats/:id
// ---------------------------------------------------------------------------
export async function deleteConversation(id: string): Promise<void> {
  await delay(150);
  conversations = conversations.filter((c) => c.id !== id);
  delete messages[id];
}

// ---------------------------------------------------------------------------
// GET  /api/v1/chats?search=query
// ---------------------------------------------------------------------------
export async function searchConversations(query: string): Promise<Conversation[]> {
  await delay(150);
  const q = query.toLowerCase();
  return conversations.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      (c.preview?.toLowerCase().includes(q) ?? false)
  );
}

// ---------------------------------------------------------------------------
// GET  /api/v1/chats/:id/messages
// ---------------------------------------------------------------------------
export async function getMessages(conversationId: string): Promise<Message[]> {
  await delay(200);
  return messages[conversationId] ?? [];
}

// ---------------------------------------------------------------------------
// POST /api/v1/chats/:id/messages
// ---------------------------------------------------------------------------
export async function sendMessage(
  conversationId: string,
  content: string
): Promise<SendMessageResponse> {
  await delay(600); // simulate AI thinking

  const userMsg: Message = {
    id: `msg_u_${Date.now()}`,
    conversation_id: conversationId,
    role: 'user',
    content,
    timestamp: new Date().toISOString(),
  };

  const aiMsg: Message = {
    id: `msg_a_${Date.now() + 1}`,
    conversation_id: conversationId,
    role: 'assistant',
    content: `This is a dummy AI response to: "${content}".\n\nIn production, this would stream from your AI model (OpenAI, Gemini, etc.).`,
    timestamp: new Date().toISOString(),
  };

  if (!messages[conversationId]) messages[conversationId] = [];
  messages[conversationId].push(userMsg, aiMsg);

  // Update conversation preview
  const conv = conversations.find((c) => c.id === conversationId);
  if (conv) {
    conv.preview = content.slice(0, 60);
    conv.updated_at = new Date().toISOString();
    // Update title on first message
    if (conv.title === 'New Chat') {
      conv.title = content.slice(0, 40) || 'New Chat';
    }
  }

  return { message: aiMsg, conversation_id: conversationId };
}
