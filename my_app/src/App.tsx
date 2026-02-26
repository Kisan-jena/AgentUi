import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from 'react-router-dom';

import ChatLayout from './layouts/ChatLayout';
import ChatPage from './pages/ChatPage';

const router = createBrowserRouter([
  {
    element: <ChatLayout />,
    children: [
      // Root → redirect to new chat
      { path: '/', element: <Navigate to="/c/new" replace /> },

      // New chat (no chatId yet — empty welcome state)
      { path: '/c/new', element: <ChatPage /> },

      // Existing chat
      { path: '/c/:chatId', element: <ChatPage /> },

      // Catch-all
      { path: '*', element: <Navigate to="/c/new" replace /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
