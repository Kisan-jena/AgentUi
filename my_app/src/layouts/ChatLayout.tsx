import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar/Sidebar';
import { ChatProvider } from '../store/chat.store';

export default function ChatLayout() {
  return (
    <ChatProvider>
      <div className="flex h-screen bg-white overflow-hidden">
        <Sidebar />

        <main className="flex-1 overflow-hidden">
          <Outlet />
        </main>
      </div>
    </ChatProvider>
  );
}
