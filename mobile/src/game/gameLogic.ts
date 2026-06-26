import { Board, Player } from './types';
import { WIN_LINES } from './constants';

export function checkWinner(board: Board): { winner: Player; line: [number, number, number] } | null {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as Player, line };
    }
  }
  return null;
}

export function isDraw(board: Board): boolean {
  return board.every((cell) => cell !== null) && checkWinner(board) === null;
}

export function applyMove(board: Board, index: number, player: Player): Board {
  const next = [...board] as Board;
  next[index] = player;
  return next;
}

export function getEmptyCells(board: Board): number[] {
  return board.map((v, i) => (v === null ? i : -1)).filter((i) => i >= 0);
}
