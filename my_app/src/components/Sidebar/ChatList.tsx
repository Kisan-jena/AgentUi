import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import * as chatApi from '../../api/chat.api';
import { useChatStore } from '../../store/chat.store';
import ChatItem from './ChatItem';
import Loader from '../Common/Loader';
import { useState } from 'react';

interface ChatListProps {
  searchQuery: string;
}

export default function ChatList({ searchQuery }: ChatListProps) {
  const { chatId } = useParams<{ chatId: string }>();
  const navigate = useNavigate();
  const { conversations, setConversations, removeConversation } = useChatStore();
  const [loading, setLoading] = useState(true);

  // Initial load
  useEffect(() => {
    chatApi.getConversations().then((data) => {
      setConversations(data);
      setLoading(false);
    });
  }, [setConversations]);

  const filtered = searchQuery.trim()
    ? conversations.filter(
        (c) =>
          c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (c.preview?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
      )
    : conversations;

  const handleDelete = async (id: string) => {
    await chatApi.deleteConversation(id);
    removeConversation(id);
    if (chatId === id) navigate('/c/new');
  };

  if (loading) {
    return (
      <div className="flex justify-center py-6">
        <Loader size="sm" />
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <p className="px-3 py-4 text-xs text-gray-400 text-center">
        {searchQuery ? 'No chats found' : 'No chats yet'}
      </p>
    );
  }

  return (
    <div className="space-y-0.5">
      {filtered.map((conv) => (
        <ChatItem
          key={conv.id}
          conversation={conv}
          isActive={chatId === conv.id}
          onSelect={() => navigate(`/c/${conv.id}`)}
          onDelete={() => handleDelete(conv.id)}
        />
      ))}
    </div>
  );
}
