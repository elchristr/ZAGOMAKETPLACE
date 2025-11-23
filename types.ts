export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  description: string;
  images: string[]; // Changed from imageUrl to support multiple images
  category: string;
  authorId: string;
  authorName: string;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  createdAt: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participants: string[]; // Array of User IDs
  itemId?: string; // Optional: link to a specific item
  itemTitle?: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
}

export type Category = 'Elektwonik' | 'Mòd' | 'Kay' | 'Lwazi' | 'Machin' | 'Lòt';

export const CATEGORIES: Category[] = [
  'Elektwonik',
  'Mòd',
  'Kay',
  'Lwazi',
  'Machin',
  'Lòt'
];