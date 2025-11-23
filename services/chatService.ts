import { Conversation, Message } from "../types";
import { supabase } from "../lib/supabaseClient";

export const chatService = {

  async getUserConversations(userId: string): Promise<Conversation[]> {
    // Fetches conversations where participants array contains userId
    const { data, error } = await supabase
      .from('conversations')
      .select('*')
      .contains('participants', [userId])
      .order('last_message_at', { ascending: false });

    if (error) {
        console.error("Error fetching conversations", error);
        return [];
    }
    
    return data.map((c: any) => ({
        id: c.id,
        participants: c.participants,
        itemId: c.item_id,
        itemTitle: c.item_title,
        lastMessage: c.last_message,
        lastMessageAt: c.last_message_at,
        unreadCount: 0 // Not implemented yet
    }));
  },

  async getMessages(conversationId: string): Promise<Message[]> {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });

    if (error) return [];

    return data.map((m: any) => ({
        id: m.id,
        conversationId: m.conversation_id,
        senderId: m.sender_id,
        content: m.content,
        createdAt: m.created_at,
        read: m.read
    }));
  },

  async sendMessage(conversationId: string, senderId: string, content: string): Promise<Message> {
    // 1. Insert Message
    const { data: msgData, error: msgError } = await supabase
      .from('messages')
      .insert({
        conversation_id: conversationId,
        sender_id: senderId,
        content: content,
      })
      .select()
      .single();

    if (msgError || !msgData) throw new Error("Failed to send message");

    // 2. Update Conversation Metadata (last_message)
    await supabase
      .from('conversations')
      .update({
        last_message: content,
        last_message_at: new Date().toISOString()
      })
      .eq('id', conversationId);

    return {
        id: msgData.id,
        conversationId: msgData.conversation_id,
        senderId: msgData.sender_id,
        content: msgData.content,
        createdAt: msgData.created_at,
        read: msgData.read
    };
  },

  async createConversation(participants: string[], itemId?: string, itemTitle?: string): Promise<Conversation> {
    // Check if conversation exists between these participants for this item
    // This is tricky with RLS and simple queries. For now, we just create a new one if ID isn't known, 
    // or we rely on the frontend to pass an existing ID. 
    // A better approach: Query conversations containing both participants.
    
    // Simplified: Check if any conversation exists for this itemId with these participants
    if (itemId) {
        const { data: existing } = await supabase
        .from('conversations')
        .select('*')
        .eq('item_id', itemId)
        .contains('participants', participants)
        .maybeSingle();
        
        if (existing) {
             return {
                id: existing.id,
                participants: existing.participants,
                itemId: existing.item_id,
                itemTitle: existing.item_title,
                lastMessage: existing.last_message,
                lastMessageAt: existing.last_message_at,
                unreadCount: 0
            };
        }
    }

    const { data, error } = await supabase
      .from('conversations')
      .insert({
        participants,
        item_id: itemId,
        item_title: itemTitle,
        last_message: 'Kòmansman',
        last_message_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error || !data) throw new Error("Failed to create conversation");

    return {
        id: data.id,
        participants: data.participants,
        itemId: data.item_id,
        itemTitle: data.item_title,
        lastMessage: data.last_message,
        lastMessageAt: data.last_message_at,
        unreadCount: 0
    };
  }
};