import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as userApi from '../../api/user.api';
import type { User } from '../../types/user.types';
import Avatar from '../Common/Avatar';

interface ProfileSectionProps {
  collapsed?: boolean;
}

export default function ProfileSection({ collapsed }: ProfileSectionProps) {
  const [user, setUser] = useState<User | null>(null);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    userApi.getCurrentUser().then(setUser);
  }, []);

  if (!user) return null;

  return (
    <div className="relative">
      {open && (
        <div className={`absolute bottom-full mb-1 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-10 ${
          collapsed ? 'left-1/2 transform -translate-x-1/2 w-40' : 'left-0 right-0'
        }`}>
          <button
            onClick={() => {
              setOpen(false);
              navigate('/profile');
            }}
            className="w-full px-4 py-2.5 text-sm text-left text-gray-700 hover:bg-gray-100 transition-colors"
          >
            Settings
          </button>
          <div className="border-t border-gray-100" />
          <button
            onClick={() => {
              userApi.logout();
              setOpen(false);
            }}
            className="w-full px-4 py-2.5 text-sm text-left text-red-500 hover:bg-gray-100 transition-colors"
          >
            Log out
          </button>
        </div>
      )}

      {collapsed ? (
        <button
          onClick={() => setOpen((v) => !v)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          title={user.name}
        >
          <Avatar name={user.name} size="sm" />
        </button>
      ) : (
        <button
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <Avatar name={user.name} size="sm" />
          <div className="flex-1 text-left min-w-0">
            <p className="text-[13px] font-medium text-gray-800 truncate">{user.name}</p>
          </div>
          <svg
            className={`w-4 h-4 text-gray-400 transition-transform shrink-0 ${open ? 'rotate-180' : ''}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
