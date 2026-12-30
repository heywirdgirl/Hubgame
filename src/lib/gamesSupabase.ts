import { getSupabase } from './supabase';
import type { Game, GameSummary } from '../types/game';

const GAMES_TABLE = 'games';

function rowToGame(row: Record<string, unknown>): Game {
  return {
    id: row.id as string,
    slug: row.slug as string,
    title: row.title as string,
    category: row.category as string,
    tags: (row.tags as string[]) ?? [],
    description: row.description as string,
    content: (row.content as string) ?? '',
    version: (row.version as string) ?? '1.0.0',
    is_featured: (row.is_featured as boolean) ?? false,
    status: (row.status as Game['status']) ?? 'published',
    seo: row.seo as Game['seo'],
    assets: row.assets as Game['assets'],
    stats: (row.stats as Game['stats']) ?? {
      plays: 0,
      likes: 0,
      rating_avg: 0,
      rating_count: 0,
    },
    leaderboard_id: row.leaderboard_id as string | undefined,
    created_at: row.created_at as string,
    updated_at: row.updated_at as string,
  };
}

export async function getGameBySlug(slug: string): Promise<Game | null> {
  try {
    const { data, error } = await getSupabase()
      .from(GAMES_TABLE)
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .limit(1)
      .maybeSingle();

    if (error) throw error;
    return data ? rowToGame(data) : null;
  } catch (err) {
    console.error('[getGameBySlug] error:', err);
    return null;
  }
}

export async function getGameById(id: string): Promise<Game | null> {
  try {
    const { data, error } = await getSupabase()
      .from(GAMES_TABLE)
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;
    return data ? rowToGame(data) : null;
  } catch (err) {
    console.error('[getGameById] error:', err);
    return null;
  }
}

export async function getAllGames(): Promise<GameSummary[]> {
  try {
    const { data, error } = await getSupabase()
      .from(GAMES_TABLE)
      .select('id,slug,title,category,tags,description,is_featured,status,assets,stats')
      .eq('status', 'published');

    if (error) throw error;
    return (data ?? [])
      .map((row) => rowToGame(row))
      .sort((a, b) => {
        if (a.is_featured !== b.is_featured) return a.is_featured ? -1 : 1;
        return (b.stats?.plays ?? 0) - (a.stats?.plays ?? 0);
      });
  } catch (err) {
    console.error('[getAllGames] error:', err);
    return [];
  }
}

export async function getFeaturedGames(maxItems = 3): Promise<GameSummary[]> {
  try {
    const { data, error } = await getSupabase()
      .from(GAMES_TABLE)
      .select('id,slug,title,category,tags,description,is_featured,status,assets,stats')
      .eq('status', 'published')
      .eq('is_featured', true)
      .order('stats->plays', { ascending: false })
      .limit(maxItems);

    if (error) throw error;
    return (data ?? []).map((row) => rowToGame(row));
  } catch (err) {
    console.error('[getFeaturedGames] error:', err);
    return [];
  }
}

export async function incrementPlayCount(gameId: string): Promise<void> {
  try {
    const { error } = await getSupabase().rpc('increment_game_plays', {
      game_id: gameId,
    });
    if (error) throw error;
  } catch (err) {
    console.error('[incrementPlayCount] error:', err);
  }
}

export async function getAllGameSlugs(): Promise<string[]> {
  try {
    const { data, error } = await getSupabase()
      .from(GAMES_TABLE)
      .select('slug')
      .eq('status', 'published');

    if (error) throw error;
    return (data ?? []).map((row) => row.slug);
  } catch (err) {
    console.error('[getAllGameSlugs] error:', err);
    return [];
  }
}
