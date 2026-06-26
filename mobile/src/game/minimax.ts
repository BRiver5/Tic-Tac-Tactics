import { Board, Difficulty, Player } from './types';
import { WIN_LINES } from './constants';

function evaluate(board: Board): Player | null {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a] as Player;
    }
  }
  return null;
}

function minimax(
  board: Board,
  depth: number,
  isMaximizing: boolean,
  alpha: number,
  beta: number
): number {
  const winner = evaluate(board);
  if (winner === 'O') return 10 - depth;
  if (winner === 'X') return depth - 10;

  const empties: number[] = [];
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) empties.push(i);
  }
  if (empties.length === 0) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (const idx of empties) {
      board[idx] = 'O';
      best = Math.max(best, minimax(board, depth + 1, false, alpha, beta));
      board[idx] = null;
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (const idx of empties) {
      board[idx] = 'X';
      best = Math.min(best, minimax(board, depth + 1, true, alpha, beta));
      board[idx] = null;
      beta = Math.min(beta, best);
      if (beta <= alpha) break;
    }
    return best;
  }
}

function getRandomMove(board: Board): number {
  const empties: number[] = [];
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) empties.push(i);
  }
  if (empties.length === 0) return -1;
  return empties[Math.floor(Math.random() * empties.length)];
}

export function getBestMove(board: Board): number {
  const working = [...board] as Board;
  let bestScore = -Infinity;
  let bestIndex = -1;
  for (let i = 0; i < 9; i++) {
    if (working[i] === null) {
      working[i] = 'O';
      const score = minimax(working, 0, false, -Infinity, Infinity);
      working[i] = null;
      if (score > bestScore) {
        bestScore = score;
        bestIndex = i;
      }
    }
  }
  return bestIndex;
}

export function getCpuMove(board: Board, difficulty: Difficulty): number {
  switch (difficulty) {
    case 'easy':
      return getRandomMove(board);
    case 'medium':
      // 45% chance of a random mistake
      return Math.random() < 0.45 ? getRandomMove(board) : getBestMove(board);
    case 'hard':
    default:
      return getBestMove(board);
  }
}
