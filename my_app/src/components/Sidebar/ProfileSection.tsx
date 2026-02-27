import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, HelpCircle, LogOut } from 'lucide-react';
import * as userApi from '../../api/user.api';
import type { User as UserType } from '../../types/user.types';
import Avatar from '../Common/Avatar';
import SettingsModal from '../Settings/SettingsModal';

interface ProfileSectionProps {
  collapsed?: boolean;
}

export default function ProfileSection({ collapsed }: ProfileSectionProps) {
  const [user, setUser] = useState<UserType | null>(null);
  const [open, setOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<'profile' | 'notifications' | 'personalization' | 'data-sources'>('profile');
  const navigate = useNavigate();

  useEffect(() => {
    userApi.getCurrentUser().then(setUser);
  }, []);

  if (!user) return null;

  return (
    <div className="relative z-50">
      {open && (
        <div className={`absolute bottom-full mb-2 bg-white border border-gray-200 rounded-xl shadow-xl overflow-visible z-50 ${
          collapsed ? 'left ml-2 w-56' : 'right-0 w-56'
        }`}>
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <Avatar name={user.name} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                <p className="text-xs text-gray-500 truncate">{user.email || '@username'}</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setOpen(false);
              setSettingsTab('profile');
              setSettingsOpen(true);
            }}
            className="w-full px-4 py-2.5 text-sm text-left text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-3"
          >
            <User size={18} className="text-gray-600" strokeWidth={1.5} />
            Profile
          </button>

          <button
            onClick={() => {
              setOpen(false);
              setSettingsTab('personalization');
              setSettingsOpen(true);
            }}
            className="w-full px-4 py-2.5 text-sm text-left text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-3"
          >
            <Settings size={18} className="text-gray-600" strokeWidth={1.5} />
            Settings
          </button>

          <button
            onClick={() => {
              setOpen(false);
              navigate('/help');
            }}
            className="w-full px-4 py-2.5 text-sm text-left text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-3"
          >
            <HelpCircle size={18} className="text-gray-600" strokeWidth={1.5} />
            Help
          </button>

          <div className="border-t border-gray-100" />
          <button
            onClick={() => {
              userApi.logout();
              setOpen(false);
            }}
            className="w-full px-4 py-2.5 text-sm text-left text-red-500 hover:bg-gray-50 transition-colors flex items-center gap-3"
          >
            <LogOut size={18} className="text-red-500" strokeWidth={1.5} />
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

      <SettingsModal 
        isOpen={settingsOpen} 
        onClose={() => setSettingsOpen(false)}
        initialTab={settingsTab}
      />
    </div>
  );
}
