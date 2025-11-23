import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { chatService } from '../services/chatService';
import { Conversation, Message } from '../types';
import { Send, User, MessageSquare } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export const Chat: React.FC = () => {
  const { user } = useStore();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeConversationId = searchParams.get('cid');

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isFirstLoadRef = useRef(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  useEffect(() => {
    if (user) {
      const loadConvs = async () => {
        const data = await chatService.getUserConversations(user.id);
        setConversations(data);
        setIsLoading(false);
      };
      loadConvs();
    }
  }, [user]);

  useEffect(() => {
    if (activeConversationId) {
      isFirstLoadRef.current = true;
      const loadMessages = async () => {
        const data = await chatService.getMessages(activeConversationId);
        setMessages(prev => {
          if (prev.length === data.length) {
            const lastPrev = prev[prev.length - 1];
            const lastNew = data[data.length - 1];
            if ((!lastPrev && !lastNew) || (lastPrev && lastNew && lastPrev.id === lastNew.id)) {
              return prev;
            }
          }
          return data;
        });
      };
      loadMessages();
      const interval = setInterval(loadMessages, 3000);
      return () => clearInterval(interval);
    } else {
      setMessages([]);
    }
  }, [activeConversationId]);

  useEffect(() => {
    if (messagesEndRef.current && messages.length > 0) {
      const behavior = isFirstLoadRef.current ? 'auto' : 'smooth';
      messagesEndRef.current.scrollIntoView({ behavior });
      if (isFirstLoadRef.current) isFirstLoadRef.current = false;
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConversationId || !user) return;
    try {
      const sentMsg = await chatService.sendMessage(activeConversationId, user.id, newMessage);
      setMessages(prev => [...prev, sentMsg]);
      setNewMessage('');
      isFirstLoadRef.current = false;
      setConversations(prev => prev.map(c => 
        c.id === activeConversationId 
          ? { ...c, lastMessage: sentMsg.content, lastMessageAt: sentMsg.createdAt }
          : c
      ).sort((a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime()));
    } catch (error) {
      console.error("Error sending message", error);
    }
  };

  const selectConversation = (id: string) => {
    setSearchParams({ cid: id });
  };

  if (isLoading) return <div className="p-8 text-center font-black uppercase text-2xl">CHAJMAN SISTÈM...</div>;

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-6rem)] bg-white sm:h-[600px] sm:my-8 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col sm:flex-row overflow-hidden">
      
      {/* Sidebar */}
      <div className={`w-full sm:w-1/3 border-r-4 border-black flex flex-col bg-gray-50 ${activeConversationId ? 'hidden sm:flex' : 'flex'}`}>
        <div className="p-4 border-b-4 border-black bg-[#FF4500] text-white">
          <h2 className="font-black uppercase text-xl">Mesaj</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.length === 0 ? (
            <div className="p-6 text-center text-gray-500 font-mono text-sm">
              PA GEN SIYAL.
            </div>
          ) : (
            conversations.map(conv => (
              <button
                key={conv.id}
                onClick={() => selectConversation(conv.id)}
                className={`w-full text-left p-4 border-b-2 border-black transition-colors ${activeConversationId === conv.id ? 'bg-black text-white' : 'hover:bg-gray-200 text-black'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`border-2 p-1 ${activeConversationId === conv.id ? 'border-white' : 'border-black'}`}>
                    <User className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline">
                       <p className="font-bold uppercase truncate">
                         {conv.itemTitle || 'USER'}
                       </p>
                    </div>
                    <p className={`text-xs font-mono truncate mt-1 ${activeConversationId === conv.id ? 'text-gray-400' : 'text-gray-600'}`}>
                      &gt; {conv.lastMessage}
                    </p>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Main Area */}
      <div className={`flex-1 flex flex-col bg-white ${!activeConversationId ? 'hidden sm:flex' : 'flex'}`}>
        {activeConversationId ? (
          <>
            {/* Header */}
            <div className="p-4 border-b-4 border-black flex items-center justify-between bg-white">
              <button onClick={() => setSearchParams({})} className="mr-3 sm:hidden text-black font-bold">
                 &lt; RETOUNEN
              </button>
              <h3 className="font-black uppercase text-lg">
                {conversations.find(c => c.id === activeConversationId)?.itemTitle || 'TERMINAL'}
              </h3>
              <div className="w-3 h-3 bg-green-500 animate-pulse"></div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-100 font-mono text-sm">
              {messages.map(msg => {
                const isMe = msg.senderId === user?.id;
                return (
                  <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] ${
                      isMe 
                        ? 'bg-[#FF4500] text-white' 
                        : 'bg-white text-black'
                    }`}>
                      <p>{msg.content}</p>
                      <p className={`text-[10px] mt-2 text-right opacity-70`}>
                        {new Date(msg.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </p>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-4 bg-white border-t-4 border-black">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="KÒMAND..."
                  className="flex-1 border-2 border-black px-4 py-3 font-mono focus:outline-none focus:bg-gray-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                />
                <button 
                  type="submit" 
                  disabled={!newMessage.trim()}
                  className="p-3 bg-black text-white border-2 border-black hover:bg-[#FF4500] disabled:opacity-50 transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-black p-8 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')]">
            <div className="border-4 border-black p-6 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center">
              <h3 className="font-black text-2xl uppercase mb-2">Sistèm Pare</h3>
              <p className="font-mono text-sm">CHWAZI YON KONVÈSASYON POU KÒMANSE PALE.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};