import { useNavigate } from 'react-router-dom';

export default function NewChatButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/c/new')}
      className="p-1.5 rounded-lg hover:bg-black/5 text-gray-500 transition-colors"
      title="New chat"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    </button>
  );
}
