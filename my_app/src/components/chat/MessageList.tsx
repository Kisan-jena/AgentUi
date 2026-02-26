import { useEffect, useRef } from 'react';
import type { Message } from '../../types/chat.types';
import UserRequestBox from './UserRequestBox';
import ResponseMsgBox from './ResponseMsgBox';
import Loader from '../Common/Loader';

interface MessageListProps {
  messages: Message[];
  isSending: boolean;
}

export default function MessageList({ messages, isSending }: MessageListProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-170 mx-auto px-4 py-6 space-y-5">
        {messages.map((msg) =>
          msg.role === 'user' ? (
            <UserRequestBox key={msg.id} message={msg} />
          ) : (
            <ResponseMsgBox key={msg.id} message={msg} />
          )
        )}

        {/* Typing indicator */}
        {isSending && (
          <div className="flex justify-start gap-3">
            <div className="flex items-center gap-1.5 pt-2">
              <Loader size="sm" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
}
