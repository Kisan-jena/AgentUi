export interface Conversation {
  id: string;
  user_id: string;
  title: string;
  preview?: string;
  created_at: string;
  updated_at?: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface SendMessageResponse {
  message: Message;
  conversation_id: string;
}
