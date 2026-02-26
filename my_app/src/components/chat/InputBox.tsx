import { useEffect, useRef, useState } from 'react';

interface InputBoxProps {
  onSend: (content: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export default function InputBox({ onSend, disabled, placeholder }: InputBoxProps) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [value]);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <div className="px-4 pb-3 pt-1">
      <div className="max-w-170 mx-auto">
        <div className="relative flex items-end border border-gray-200 rounded-3xl px-2 py-2 gap-1 bg-gray-50/60 focus-within:border-gray-300 focus-within:bg-white focus-within:shadow-sm transition-all">
          {/* Attach / + button */}
          <button
            className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-200/70 transition-colors shrink-0"
            title="Attach"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </button>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder ?? 'Ask anything'}
            disabled={disabled}
            rows={1}
            className="flex-1 bg-transparent text-gray-900 text-[14px] placeholder-gray-400 resize-none focus:outline-none leading-relaxed max-h-48 disabled:opacity-60 py-1.5 px-1"
          />

          <div className="flex items-center gap-0.5 shrink-0">
            {/* Mic button */}
            <button
              className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-200/70 transition-colors"
              title="Voice input"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4M12 15a3 3 0 003-3V5a3 3 0 00-6 0v7a3 3 0 003 3z" />
              </svg>
            </button>

            {/* Send button */}
            <button
              onClick={handleSend}
              disabled={!canSend}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shrink-0 ${
                canSend
                  ? 'bg-orange-400 text-white  cursor-pointer'
                  : 'bg-orange-200  text-white cursor-default'
              }`}
              title="Send (Enter)"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m-7 7l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
        <p className="text-[11px] text-gray-400 text-center mt-2 select-none">
          ZigmaAi can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
}
