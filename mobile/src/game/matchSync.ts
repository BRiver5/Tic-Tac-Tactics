import AsyncStorage from '@react-native-async-storage/async-storage';
import { PENDING_MATCHES_KEY } from './constants';
import { GameMode, Outcome, PendingMatch } from './types';
import { apiFetch } from '../api/client';

async function getPending(): Promise<PendingMatch[]> {
  try {
    const raw = await AsyncStorage.getItem(PENDING_MATCHES_KEY);
    return raw ? (JSON.parse(raw) as PendingMatch[]) : [];
  } catch {
    return [];
  }
}

async function setPending(queue: PendingMatch[]): Promise<void> {
  await AsyncStorage.setItem(PENDING_MATCHES_KEY, JSON.stringify(queue));
}

async function postMatch(payload: {
  device_id: string;
  mode: GameMode;
  outcome: Outcome;
}): Promise<void> {
  await apiFetch('/matches', { method: 'POST', body: JSON.stringify(payload) });
}

export async function recordMatch(
  deviceId: string,
  mode: GameMode,
  outcome: Outcome
): Promise<void> {
  try {
    await postMatch({ device_id: deviceId, mode, outcome });
  } catch {
    const queue = await getPending();
    queue.push({ device_id: deviceId, mode, outcome, queued_at: new Date().toISOString() });
    await setPending(queue);
  }
}

export async function flushPendingMatches(): Promise<void> {
  const queue = await getPending();
  if (queue.length === 0) return;
  const remaining: PendingMatch[] = [];
  for (const match of queue) {
    try {
      await postMatch(match);
    } catch {
      remaining.push(match);
    }
  }
  await setPending(remaining);
}
