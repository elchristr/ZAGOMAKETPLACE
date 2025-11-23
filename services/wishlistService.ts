import { supabase } from "../lib/supabaseClient";

export const wishlistService = {

  async getUserFavorites(userId: string): Promise<string[]> {
    const { data, error } = await supabase
        .from('favorites')
        .select('item_id')
        .eq('user_id', userId);
    
    if (error) return [];
    return data.map((f: any) => f.item_id);
  },

  async toggleFavorite(userId: string, itemId: string): Promise<boolean> {
    // Check if exists
    const { data } = await supabase
        .from('favorites')
        .select('*')
        .eq('user_id', userId)
        .eq('item_id', itemId)
        .maybeSingle();

    if (data) {
        // Delete
        await supabase.from('favorites').delete().eq('user_id', userId).eq('item_id', itemId);
        return false;
    } else {
        // Insert
        await supabase.from('favorites').insert({ user_id: userId, item_id: itemId });
        return true;
    }
  }
};