import type { Message } from '../../types/chat.types';

interface UserRequestBoxProps {
  message: Message;
}

export default function UserRequestBox({ message }: UserRequestBoxProps) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[75%] px-4 py-2.5 bg-orange-300/35 rounded-3xl text-gray-900 text-[14px] leading-relaxed whitespace-pre-wrap wrap-break-word">
        {message.content}
      </div>
    </div>
  );
}
