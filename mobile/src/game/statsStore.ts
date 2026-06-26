import AsyncStorage from '@react-native-async-storage/async-storage';
import { STATS_CACHE_KEY } from './constants';
import { Stats, Outcome } from './types';
import { apiFetch } from '../api/client';

const DEFAULT_STATS: Stats = { wins: 0, losses: 0, draws: 0 };

export async function loadCachedStats(): Promise<Stats> {
  try {
    const raw = await AsyncStorage.getItem(STATS_CACHE_KEY);
    return raw ? (JSON.parse(raw) as Stats) : DEFAULT_STATS;
  } catch {
    return DEFAULT_STATS;
  }
}

export async function saveCachedStats(stats: Stats): Promise<void> {
  try {
    await AsyncStorage.setItem(STATS_CACHE_KEY, JSON.stringify(stats));
  } catch {
    // silently fail
  }
}

export async function fetchAndCacheStats(deviceId: string): Promise<Stats> {
  const stats = await apiFetch<Stats>(`/stats/${deviceId}`);
  await saveCachedStats(stats);
  return stats;
}

export function addLocalOutcome(stats: Stats, outcome: Outcome): Stats {
  return {
    wins: stats.wins + (outcome === 'win' ? 1 : 0),
    losses: stats.losses + (outcome === 'loss' ? 1 : 0),
    draws: stats.draws + (outcome === 'draw' ? 1 : 0),
  };
}
