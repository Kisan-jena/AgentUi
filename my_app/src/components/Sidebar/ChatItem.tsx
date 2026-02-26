import type { Conversation } from '../../types/chat.types';
import { cn } from '../../lib/utils';

interface ChatItemProps {
  conversation: Conversation;
  isActive: boolean;
  onSelect: () => void;
  onDelete: () => void;
}

export default function ChatItem({
  conversation,
  isActive,
  onSelect,
  onDelete,
}: ChatItemProps) {
  return (
    <div
      onClick={onSelect}
      className={cn(
        'group relative flex items-center px-3 py-2 rounded-xl cursor-pointer transition-colors text-[13px]',
        isActive ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
      )}
    >
      <p className="flex-1 truncate">{conversation.title}</p>

      {/* Delete – visible on hover */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="opacity-0 group-hover:opacity-100 shrink-0 p-1 hover:bg-gray-200 rounded-lg transition-all ml-1"
        title="Delete"
      >
        <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}
