import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { getOrCreateDeviceId } from './deviceId';
import {
  addLocalOutcome,
  fetchAndCacheStats,
  loadCachedStats,
  saveCachedStats,
} from './statsStore';
import { recordMatch, flushPendingMatches } from './matchSync';
import { GameMode, Outcome, Stats } from './types';

interface AppContextValue {
  deviceId: string;
  stats: Stats;
  isReady: boolean;
  recordAndSyncMatch: (mode: GameMode, outcome: Outcome) => void;
  refreshStats: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [deviceId, setDeviceId] = useState('');
  const [stats, setStats] = useState<Stats>({ wins: 0, losses: 0, draws: 0 });
  const [isReady, setIsReady] = useState(false);
  const deviceIdRef = useRef('');
  const statsRef = useRef<Stats>({ wins: 0, losses: 0, draws: 0 });

  useEffect(() => {
    async function bootstrap() {
      const id = await getOrCreateDeviceId();
      deviceIdRef.current = id;
      setDeviceId(id);

      const cached = await loadCachedStats();
      statsRef.current = cached;
      setStats(cached);

      setIsReady(true);

      flushPendingMatches().catch(() => {});
      fetchAndCacheStats(id)
        .then((s) => {
          statsRef.current = s;
          setStats(s);
        })
        .catch(() => {});
    }
    bootstrap();
  }, []);

  function refreshStats() {
    if (!deviceIdRef.current) return;
    fetchAndCacheStats(deviceIdRef.current)
      .then((s) => {
        statsRef.current = s;
        setStats(s);
      })
      .catch(() => {});
  }

  function recordAndSyncMatch(mode: GameMode, outcome: Outcome) {
    const updated = addLocalOutcome(statsRef.current, outcome);
    statsRef.current = updated;
    setStats(updated);
    saveCachedStats(updated).catch(() => {});
    recordMatch(deviceIdRef.current, mode, outcome).catch(() => {});
  }

  return (
    <AppContext.Provider value={{ deviceId, stats, isReady, recordAndSyncMatch, refreshStats }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
