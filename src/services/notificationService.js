import { supabase } from '../lib/supabase';

export const notificationService = {
  getNotificationSettings: async () => {
    try {
      const { data, error } = await supabase?.from('notification_settings')?.select('*')?.single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  updateNotificationSettings: async (updates) => {
    try {
      const { data, error } = await supabase?.from('notification_settings')?.upsert(updates)?.select()?.single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },
};