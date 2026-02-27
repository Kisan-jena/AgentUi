import { useState } from 'react';
import { X, User, Bell, Palette, Database } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'profile' | 'notifications' | 'personalization' | 'data-sources';
}

export default function SettingsModal({ isOpen, onClose, initialTab = 'profile' }: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState(initialTab);

  if (!isOpen) return null;

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'personalization', label: 'Personalization', icon: Palette },
    { id: 'data-sources', label: 'Data sources', icon: Database },
  ];

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-[720px] h-[520px] flex overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-52 border-r border-gray-200 p-4 overflow-y-auto flex-shrink-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900">Settings</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    activeTab === item.id
                      ? 'bg-gray-100 text-gray-900 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <IconComponent size={16} strokeWidth={1.5} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 p-6 overflow-y-auto">
          {activeTab === 'profile' && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-5">Profile</h3>
              <div className="space-y-5">
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="text-sm font-medium text-gray-900">Johnny Doe</p>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-sm font-medium text-gray-900">johnny@example.com</p>
                </div>

                <div className="pt-1">
                  <p className="text-sm font-semibold text-gray-900 mb-1">AI Service Provider</p>
                  <p className="text-xs text-gray-500 mb-4">Connect your own API key to use with the AI features.</p>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">OpenAI API Key</label>
                      <input
                        type="password"
                        placeholder="sk-..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Anthropic API Key</label>
                      <input
                        type="password"
                        placeholder="sk-ant-..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Google Gemini API Key</label>
                      <input
                        type="password"
                        placeholder="AIza..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
                      />
                    </div>
                    <button className="px-5 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors">
                      Save Keys
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <Bell size={36} strokeWidth={1.2} className="text-gray-300 mb-4" />
              <h3 className="text-base font-semibold text-gray-700 mb-1">Coming Soon</h3>
              <p className="text-sm text-gray-400">Notification settings will be available in a future update.</p>
            </div>
          )}

          {activeTab === 'personalization' && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-5">Personalization</h3>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">Nickname</label>
                  <input
                    type="text"
                    placeholder="What should the AI call you?"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">Occupation</label>
                  <input
                    type="text"
                    placeholder="Small-batch home sourdough baker"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">More about you</label>
                  <textarea
                    placeholder="Interests, values, or preferences to keep in mind"
                    rows={3}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300 resize-none"
                  />
                </div>
                <button className="px-5 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors">
                  Save
                </button>
              </div>
            </div>
          )}

          {activeTab === 'data-sources' && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-5">Data sources</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Connected Services</p>
                    <p className="text-xs text-gray-500 mt-0.5">Google Drive, Dropbox, OneDrive</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Active</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Database Connections</p>
                    <p className="text-xs text-gray-500 mt-0.5">No databases connected</p>
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Inactive</span>
                </div>
                <button className="mt-2 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors">
                  Add Data Source
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
