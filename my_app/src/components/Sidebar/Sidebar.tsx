import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatList from './ChatList';
import ProfileSection from './ProfileSection';
import zigmaIconDark from '../../assets/zigma-icon-dark.svg';

export default function Sidebar(){
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [collapsed, setCollapsed] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputAreaRef = useRef<HTMLDivElement>(null);

  const toggleSearch = () => {
    if (searchOpen) {
      setSearch('');
      setSearchOpen(false);
    } else {
      setSearchOpen(true);
      setTimeout(() => searchRef.current?.focus(), 50);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (searchOpen && 
          searchContainerRef.current && !searchContainerRef.current.contains(target) &&
          searchInputAreaRef.current && !searchInputAreaRef.current.contains(target)) {
        setSearch('');
        setSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [searchOpen]);

  return (
    <div className={`h-screen bg-neutral-50 flex flex-col select-none shrink-0 border-r border-gray-200/80 transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'}`}>
      {/* Header with logo and toggle */}
      <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'} px-3  pt-3 pb-3 group`}>
        {!collapsed && (
          <img src={zigmaIconDark} alt="Zigma" className="w-5 h-5" />
        )}
        {collapsed && (
          <div className="relative w-5 h-5 flex items-center justify-center">
            <img src={zigmaIconDark} alt="Zigma" className="w-5 h-5 group-hover:hidden" />
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden group-hover:block p-1 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
              title="Open sidebar"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
        {!collapsed && (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
            title="Close sidebar"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
      </div>

      {/* Navigation buttons */}
      <nav className={`flex ${collapsed ? 'flex-col items-center' : 'flex-col'} gap-1 px-2`} ref={searchContainerRef}>
        <button
          onClick={() => navigate('/c/new')}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors ${collapsed ? 'p-2' : ''}`}
          title="New chat"
        >
          <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          {!collapsed && <span>New chat</span>}
        </button>

        <button
          onClick={() => {
            if (collapsed) {
              setCollapsed(false);
              setTimeout(() => {
                setSearchOpen(true);
                setTimeout(() => searchRef.current?.focus(), 50);
              }, 150);
            } else {
              toggleSearch();
            }
          }}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
            searchOpen ? 'bg-gray-100 text-gray-900' : 'text-gray-700 hover:bg-gray-100'
          } ${collapsed ? 'p-2' : ''}`}
          title="Search chats"
        >
          <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {!collapsed && <span>Search chats</span>}
        </button>
      </nav>

      {/* Search input - only expanded */}
      {!collapsed && searchOpen && (
        <div className="px-3 py-2" ref={searchInputAreaRef}>
          <input
            ref={searchRef}
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-300 focus:border-gray-300 bg-white"
          />
        </div>
      )}

      {/* Divider - only expanded */}
      {!collapsed && (
        <div className="mx-3 my-2 border-t border-gray-100" />
      )}

      {/* Chat list - only expanded */}
      {!collapsed && (
        <div className="flex-1 overflow-y-auto px-2 pt-1">
          <p className="text-[11px] font-medium text-gray-400 px-3 mb-2 tracking-wide">
            Your chats
          </p>
          <ChatList searchQuery={search} />
        </div>
      )}

      {collapsed && (
        <div className="flex-1" />
      )}

      {/* Profile section */}
      <div className={`${collapsed ? 'px-2 pb-3 pt-3 flex justify-center' : 'px-2 pb-3 pt-2 border-t border-gray-100'}`}>
        <ProfileSection collapsed={collapsed} />
      </div>
    </div>
  );
}
