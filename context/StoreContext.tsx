import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Listing, Conversation } from '../types';
import { chatService } from '../services/chatService';
import { wishlistService } from '../services/wishlistService';
import { supabase } from '../lib/supabaseClient';

interface StoreContextType {
  user: User | null;
  listings: Listing[];
  savedListingIds: string[];
  login: (email: string, password: string) => Promise<{ error?: any }>;
  signup: (name: string, email: string, password: string) => Promise<{ error?: any }>;
  logout: () => Promise<void>;
  addListing: (listing: Omit<Listing, 'id' | 'createdAt' | 'authorId' | 'authorName'>) => Promise<void>;
  updateUserAvatar: (avatarUrl: string) => void;
  isLoading: boolean;
  
  startConversation: (otherUserId: string, itemId?: string, itemTitle?: string) => Promise<string>;
  getConversations: () => Promise<Conversation[]>;
  toggleWishlist: (listingId: string) => Promise<void>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [savedListingIds, setSavedListingIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize and listen to Auth state
  useEffect(() => {
    const initialize = async () => {
      setIsLoading(true);
      
      // Get Session
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const mappedUser: User = {
          id: session.user.id,
          email: session.user.email || '',
          name: session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'Itilizatè',
          avatar: session.user.user_metadata?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(session.user.email || 'U')}&background=6366f1&color=fff`
        };
        setUser(mappedUser);
        
        // Load favorites
        const favs = await wishlistService.getUserFavorites(session.user.id);
        setSavedListingIds(favs);
      }

      // Load Listings
      const { data: listingsData, error } = await supabase
        .from('listings')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (listingsData) {
        // Map DB snake_case to camelCase manually if needed, but here we assume DB columns match our types or we cast loosely
        // Supabase returns keys as in DB. Let's map them to ensure type safety.
        const mappedListings: Listing[] = listingsData.map((l: any) => ({
            id: l.id,
            title: l.title,
            price: l.price,
            description: l.description,
            images: l.images || [],
            category: l.category,
            authorId: l.author_id,
            authorName: l.author_name,
            createdAt: l.created_at
        }));
        setListings(mappedListings);
      }

      setIsLoading(false);
    };

    initialize();

    // Listen for Auth Changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
         const mappedUser: User = {
          id: session.user.id,
          email: session.user.email || '',
          name: session.user.user_metadata?.name || 'Itilizatè',
          avatar: session.user.user_metadata?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(session.user.email || 'U')}`
        };
        setUser(mappedUser);
        const favs = await wishlistService.getUserFavorites(session.user.id);
        setSavedListingIds(favs);
      } else {
        setUser(null);
        setSavedListingIds([]);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  };

  const signup = async (name: string, email: string, password: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: name,
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}`
        }
      }
    });
    return { error };
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  const addListing = async (newListingData: Omit<Listing, 'id' | 'createdAt' | 'authorId' | 'authorName'>) => {
    if (!user) return;

    // Insert into Supabase
    const { data, error } = await supabase.from('listings').insert({
      title: newListingData.title,
      price: newListingData.price,
      description: newListingData.description,
      category: newListingData.category,
      images: newListingData.images, // Assuming text[] array in DB
      author_id: user.id,
      author_name: user.name
    }).select().single();

    if (data && !error) {
        const newListing: Listing = {
            id: data.id,
            title: data.title,
            price: data.price,
            description: data.description,
            images: data.images,
            category: data.category,
            authorId: data.author_id,
            authorName: data.author_name,
            createdAt: data.created_at
        };
        setListings(prev => [newListing, ...prev]);
    } else {
        console.error("Error adding listing", error);
    }
  };

  const updateUserAvatar = async (avatarUrl: string) => {
    if (!user) return;
    
    // Update Supabase User Metadata
    const { error } = await supabase.auth.updateUser({
        data: { avatar: avatarUrl }
    });

    if (!error) {
        setUser(prev => prev ? { ...prev, avatar: avatarUrl } : null);
    }
  };

  const startConversation = async (otherUserId: string, itemId?: string, itemTitle?: string) => {
    if (!user) throw new Error("Ou dwe konekte");
    const conversation = await chatService.createConversation([user.id, otherUserId], itemId, itemTitle);
    return conversation.id;
  };

  const getConversations = async () => {
    if (!user) return [];
    return await chatService.getUserConversations(user.id);
  };

  const toggleWishlist = async (listingId: string) => {
    if (!user) return;
    
    // Optimistic UI
    const isCurrentlySaved = savedListingIds.includes(listingId);
    let newSavedIds = [];
    if (isCurrentlySaved) {
      newSavedIds = savedListingIds.filter(id => id !== listingId);
    } else {
      newSavedIds = [...savedListingIds, listingId];
    }
    setSavedListingIds(newSavedIds);

    // Call Supabase Service
    await wishlistService.toggleFavorite(user.id, listingId);
  };

  return (
    <StoreContext.Provider value={{ 
      user, 
      listings, 
      savedListingIds,
      login,
      signup,
      logout, 
      addListing,
      updateUserAvatar,
      isLoading,
      startConversation,
      getConversations,
      toggleWishlist
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};