import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Pressable,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import ScreenBackground from '@/components/ui/ScreenBackground';
import BoardGrid from '@/components/game/BoardGrid';
import TurnBar from '@/components/game/TurnBar';
import { Board, COLORS, Difficulty, GameMode, Player } from '@/src/game/types';
import { checkWinner, isDraw, applyMove } from '@/src/game/gameLogic';
import { getCpuMove } from '@/src/game/minimax';

const EMPTY_BOARD: Board = Array(9).fill(null);

const DIFF_LABEL: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

export default function GameScreen() {
  const router = useRouter();
  const { mode, difficulty } = useLocalSearchParams<{ mode: GameMode; difficulty: Difficulty }>();
  const gameMode: GameMode = mode === '2player' ? '2player' : 'cpu';
  const gameDifficulty: Difficulty =
    difficulty === 'easy' ? 'easy' : difficulty === 'medium' ? 'medium' : 'hard';

  const [board, setBoard] = useState<Board>([...EMPTY_BOARD]);
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [winLine, setWinLine] = useState<[number, number, number] | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const cpuTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleGameEnd = useCallback(
    (_finalBoard: Board, winner: Player | null) => {
      setGameOver(true);
      if (winner) {
        const outcome = gameMode === 'cpu' ? (winner === 'X' ? 'win' : 'loss') : 'win';
        const winningPlayer = winner;
        setTimeout(() => {
          router.replace(
            `/result?outcome=${outcome}&mode=${gameMode}&winner=${winningPlayer}`
          );
        }, 600);
      } else {
        setTimeout(() => {
          router.replace(`/result?outcome=draw&mode=${gameMode}`);
        }, 400);
      }
    },
    [gameMode, router]
  );

  const makeMove = useCallback(
    (index: number, player: Player, currentBoard: Board) => {
      const next = applyMove(currentBoard, index, player);
      setBoard(next);

      const result = checkWinner(next);
      if (result) {
        setWinLine(result.line);
        handleGameEnd(next, result.winner);
        return next;
      }
      if (isDraw(next)) {
        handleGameEnd(next, null);
        return next;
      }
      return next;
    },
    [handleGameEnd]
  );

  const handleCellPress = useCallback(
    (index: number) => {
      if (gameOver || board[index] !== null) return;
      const next = makeMove(index, currentPlayer, board);
      if (!checkWinner(next) && !isDraw(next)) {
        setCurrentPlayer((p) => (p === 'X' ? 'O' : 'X'));
      }
    },
    [board, currentPlayer, gameOver, makeMove]
  );

  useEffect(() => {
    if (gameMode !== 'cpu' || currentPlayer !== 'O' || gameOver) return;

    cpuTimerRef.current = setTimeout(() => {
      const best = getCpuMove(board, gameDifficulty);
      if (best === -1) return;
      const next = makeMove(best, 'O', board);
      if (!checkWinner(next) && !isDraw(next)) {
        setCurrentPlayer('X');
      }
    }, 420);

    return () => {
      if (cpuTimerRef.current) clearTimeout(cpuTimerRef.current);
    };
  }, [board, currentPlayer, gameMode, gameOver, makeMove, gameDifficulty]);

  const isBoardDisabled =
    gameOver || (gameMode === 'cpu' && currentPlayer === 'O');

  const headerRight =
    gameMode === 'cpu'
      ? `CPU · ${DIFF_LABEL[gameDifficulty]}`
      : '2 Players';

  return (
    <ScreenBackground>
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Pressable onPress={() => router.replace('/')} style={styles.backBtn}>
            <Text style={styles.backText}>← Menu</Text>
          </Pressable>
          <Text style={styles.modeLabel}>{headerRight}</Text>
        </View>

        <View style={styles.center}>
          <TurnBar
            currentPlayer={currentPlayer}
            gameMode={gameMode}
            gameOver={gameOver}
          />
          <BoardGrid
            board={board}
            onCellPress={handleCellPress}
            disabled={isBoardDisabled}
            winLine={winLine}
          />
        </View>
      </SafeAreaView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backBtn: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  backText: {
    color: COLORS.titleText,
    fontFamily: 'Nunito_700Bold',
    fontSize: 16,
  },
  modeLabel: {
    color: COLORS.titleText,
    fontFamily: 'Nunito_500Medium',
    fontSize: 14,
    opacity: 0.8,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingBottom: 24,
  },
});
