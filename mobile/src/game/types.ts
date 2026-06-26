export type Player = 'X' | 'O';
export type Board = (Player | null)[];
export type GameMode = 'cpu' | '2player';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Outcome = 'win' | 'loss' | 'draw';

export interface Stats {
  wins: number;
  losses: number;
  draws: number;
}

export interface PendingMatch {
  device_id: string;
  mode: GameMode;
  outcome: Outcome;
  queued_at: string;
}

export const COLORS = {
  bgPrimary: '#9AA1F0',
  bgGrid: '#A9AFF5',
  boardFrame: '#2B2852',
  cellFill: '#37335E',
  cellEdge: '#221F3F',
  cellNumber: '#6E6BA0',
  pieceX: '#8FDDEA',
  pieceO: '#F2A6C8',
  titleText: '#F4F2FF',
  pillPink: '#F7B8D0',
  pillYellow: '#F5DDA0',
  pillMint: '#B8EFE3',
  turnBarText: '#FFFFFF',
  navyText: '#2B2852',
} as const;
