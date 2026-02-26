import { useEffect, useState } from 'react';
import type { Message } from '../../types/chat.types';
import MessageList from './MessageList';
import InputBox from './InputBox';
import * as userApi from '../../api/user.api';

interface ChatSectionProps {
  messages: Message[];
  isSending: boolean;
  isNew: boolean;
  onSend: (content: string) => void;
}

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

/* ---- Header bar (always visible) ---- */
function ChatHeader() {
  return (
    <div className="flex items-center justify-between px-4 h-12 shrink-0">
      <button className="flex items-center gap-1 text-sm font-semibold text-gray-800 hover:bg-gray-100 rounded-xl px-2.5 py-1.5 -ml-1 transition-colors">
        ZigmaAi
        <svg className="w-3.5 h-3.5 text-gray-400 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* <div className="flex items-center gap-0.5">
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
          Share
        </button>
        <button className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 transition-colors">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="5" r="1.5" />
            <circle cx="12" cy="12" r="1.5" />
            <circle cx="12" cy="19" r="1.5" />
          </svg>
        </button>
      </div> */}
    </div>
  );
}

export default function ChatSection({
  messages,
  isSending,
  isNew,
  onSend,
}: ChatSectionProps) {
  const hasMessages = messages.length > 0;
  const [userName, setUserName] = useState('');

  useEffect(() => {
    userApi.getCurrentUser().then((u) => setUserName(u.name));
  }, []);

  // Empty state: header + centered greeting + input
  if (!hasMessages && !isSending && isNew) {
    return (
      <div className="flex flex-col h-full bg-white">
        <ChatHeader />
        <div className="flex-1 flex flex-col items-center justify-center px-4 -mt-12">
          
          <h1 className="text-[22px] font-semibold text-gray-800 mb-10">
            {getGreeting()}{userName ? `, ${userName}` : ''}
          </h1>
          <div className="w-full max-w-170">
            <InputBox onSend={onSend} disabled={isSending} placeholder="Ask anything" />
          </div>
        </div>
      </div>
    );
  }

  // Conversation state: header + messages + input at bottom
  return (
    <div className="flex flex-col h-full bg-white">
      <ChatHeader />
      <MessageList messages={messages} isSending={isSending} />
      <InputBox onSend={onSend} disabled={isSending} placeholder="Ask anything" />
    </div>
  );
}
