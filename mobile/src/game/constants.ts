export const DEVICE_ID_KEY = 'ttt_device_id';
export const STATS_CACHE_KEY = 'ttt_stats_cache';
export const PENDING_MATCHES_KEY = 'ttt_pending_matches';

export const WIN_LINES: [number, number, number][] = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

// Android emulator maps 10.0.2.2 → host machine. For physical device, change to your LAN IP.
export const API_BASE_URL = 'http://10.0.2.2:8000';
export const API_TIMEOUT_MS = 5000;

export const CELL_SIZE = 82;
export const CELL_GAP = 10;
export const BOARD_PADDING = 16;
export const BOARD_INNER = CELL_SIZE * 3 + CELL_GAP * 2;
export const BOARD_WIDTH = BOARD_INNER + BOARD_PADDING * 2;
