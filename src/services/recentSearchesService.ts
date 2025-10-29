import { supabase } from '../lib/supabase';

function getSessionId(): string {
  let sessionId = localStorage.getItem('weather_session_id');
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem('weather_session_id', sessionId);
  }
  return sessionId;
}

export const recentSearchesService = {
  async addSearch(city: string, country: string): Promise<void> {
    const sessionId = getSessionId();

    const { error } = await supabase
      .from('recent_searches')
      .insert({
        city,
        country,
        session_id: sessionId,
      });

    if (error) {
      console.error('Error saving recent search:', error);
    }
  },

  async getRecentSearches(): Promise<Array<{ city: string; country: string }>> {
    const sessionId = getSessionId();

    const { data, error } = await supabase
      .from('recent_searches')
      .select('city, country')
      .eq('session_id', sessionId)
      .order('searched_at', { ascending: false })
      .limit(3);

    if (error) {
      console.error('Error fetching recent searches:', error);
      return [];
    }

    const uniqueSearches = new Map<string, { city: string; country: string }>();
    data?.forEach((search) => {
      const key = `${search.city}-${search.country}`;
      if (!uniqueSearches.has(key)) {
        uniqueSearches.set(key, search);
      }
    });

    return Array.from(uniqueSearches.values());
  },
};
