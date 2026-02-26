import {
  createContext,
  createElement,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type { Conversation, Message } from '../types/chat.types';

// ---------------------------------------------------------------------------
// Shape
// ---------------------------------------------------------------------------

interface ChatStore {
  conversations: Conversation[];
  activeMessages: Message[];
  isSending: boolean;
  setConversations: (convs: Conversation[]) => void;
  addConversation: (conv: Conversation) => void;
  removeConversation: (id: string) => void;
  updateConversation: (conv: Conversation) => void;
  setActiveMessages: (msgs: Message[]) => void;
  appendMessages: (...msgs: Message[]) => void;
  setIsSending: (v: boolean) => void;
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const ChatContext = createContext<ChatStore | null>(null);

// ---------------------------------------------------------------------------
// Provider  — uses createElement so this file stays .ts (no JSX transform)
// ---------------------------------------------------------------------------

export function ChatProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversationsRaw] = useState<Conversation[]>([]);
  const [activeMessages, setActiveMessages] = useState<Message[]>([]);
  const [isSending, setIsSending] = useState(false);

  const setConversations = useCallback((convs: Conversation[]) => {
    setConversationsRaw(convs);
  }, []);

  const addConversation = useCallback((conv: Conversation) => {
    setConversationsRaw((prev) => [conv, ...prev]);
  }, []);

  const removeConversation = useCallback((id: string) => {
    setConversationsRaw((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const updateConversation = useCallback((updated: Conversation) => {
    setConversationsRaw((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
  }, []);

  const appendMessages = useCallback((...msgs: Message[]) => {
    setActiveMessages((prev) => [...prev, ...msgs]);
  }, []);

  const value: ChatStore = {
    conversations,
    activeMessages,
    isSending,
    setConversations,
    addConversation,
    removeConversation,
    updateConversation,
    setActiveMessages,
    appendMessages,
    setIsSending,
  };

  return createElement(ChatContext.Provider, { value }, children);
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useChatStore() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChatStore must be used inside <ChatProvider>');
  return ctx;
}

