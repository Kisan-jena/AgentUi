import { useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as chatApi from '../api/chat.api';
import { useChatStore } from '../store/chat.store';
import ChatSection from '../components/chat/ChatSection';
import Loader from '../components/Common/Loader';
import { useState } from 'react';

export default function ChatPage() {
  // If this page is rendered at /c/new, chatId will be undefined
  const { chatId } = useParams<{ chatId: string }>();
  const navigate = useNavigate();
  const {
    activeMessages,
    setActiveMessages,
    appendMessages,
    isSending,
    setIsSending,
    addConversation,
    updateConversation,
  } = useChatStore();

  const isNew = !chatId; // true when at /c/new
  const [loading, setLoading] = useState(false);

  // Load existing conversation messages
  useEffect(() => {
    if (isNew) {
      setActiveMessages([]); // clear for fresh empty state
      return;
    }
    setLoading(true);
    chatApi.getMessages(chatId).then((msgs) => {
      setActiveMessages(msgs);
      setLoading(false);
    });
  }, [chatId, isNew, setActiveMessages]);

  // Handle sending a message
  const handleSend = useCallback(
    async (content: string) => {
      setIsSending(true);
      try {
        let targetId = chatId;

        if (isNew) {
          // 1. Create a new conversation
          const conv = await chatApi.createConversation(content.slice(0, 40));
          targetId = conv.id;
          addConversation(conv);

          // 2. Navigate to the new chat URL immediately
          //    (we carry on in the same flow — no remount because we're
          //    setting messages directly in the store)
          navigate(`/c/${conv.id}`, { replace: true });
        }

        // Add optimistic user bubble
        const optimisticUser = {
          id: `opt_${Date.now()}`,
          conversation_id: targetId!,
          role: 'user' as const,
          content,
          timestamp: new Date().toISOString(),
        };
        appendMessages(optimisticUser);

        // 3. Send message → get AI response
        const { message: aiMsg } = await chatApi.sendMessage(targetId!, content);

        // Replace optimistic with real + add AI message
        setActiveMessages([
          ...activeMessages.filter((m) => m.id !== optimisticUser.id),
          optimisticUser,
          aiMsg,
        ]);

        // Update conversation preview in sidebar
        if (targetId) {
          const updated = await chatApi.getConversation(targetId);
          if (updated) updateConversation(updated);
        }
      } finally {
        setIsSending(false);
      }
    },
    [
      chatId,
      isNew,
      navigate,
      appendMessages,
      setActiveMessages,
      setIsSending,
      addConversation,
      updateConversation,
      activeMessages,
    ]
  );

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-white">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <ChatSection
      messages={activeMessages}
      isSending={isSending}
      isNew={isNew}
      onSend={handleSend}
    />
  );
}
