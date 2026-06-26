import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { COLORS, Player } from '@/src/game/types';
import { BOARD_WIDTH } from '@/src/game/constants';

interface TurnBarProps {
  currentPlayer: Player;
  gameMode: 'cpu' | '2player';
  gameOver: boolean;
}

function playerLabel(player: Player, mode: 'cpu' | '2player'): string {
  if (mode === 'cpu') {
    return player === 'X' ? 'Your turn' : 'CPU thinking...';
  }
  return player === 'X' ? 'Player X turn' : 'Player O turn';
}

function playerIcon(player: Player): string {
  return player === 'X' ? '✕' : '○';
}

export default function TurnBar({ currentPlayer, gameMode, gameOver }: TurnBarProps) {
  const prevPlayer = useRef<Player>(currentPlayer);
  const opacityX = useSharedValue(currentPlayer === 'X' ? 1 : 0);
  const opacityO = useSharedValue(currentPlayer === 'O' ? 1 : 0);

  useEffect(() => {
    if (prevPlayer.current !== currentPlayer) {
      if (currentPlayer === 'X') {
        opacityO.value = withTiming(0, { duration: 160 });
        opacityX.value = withTiming(1, { duration: 160 });
      } else {
        opacityX.value = withTiming(0, { duration: 160 });
        opacityO.value = withTiming(1, { duration: 160 });
      }
      prevPlayer.current = currentPlayer;
    }
  }, [currentPlayer]);

  const styleX = useAnimatedStyle(() => ({
    opacity: opacityX.value,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  }));
  const styleO = useAnimatedStyle(() => ({
    opacity: opacityO.value,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  }));

  if (gameOver) return null;

  return (
    <View style={styles.bar}>
      <Animated.View style={[styles.row, styleX]}>
        <Text style={[styles.icon, { color: COLORS.pieceX }]}>{playerIcon('X')}</Text>
        <Text style={styles.label}>{playerLabel('X', gameMode)}</Text>
      </Animated.View>
      <Animated.View style={[styles.row, styleO]}>
        <Text style={[styles.icon, { color: COLORS.pieceO }]}>{playerIcon('O')}</Text>
        <Text style={styles.label}>{playerLabel('O', gameMode)}</Text>
      </Animated.View>
      {/* spacer to give the bar a fixed height */}
      <Text style={styles.spacer}> </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    width: BOARD_WIDTH,
    backgroundColor: COLORS.boardFrame,
    borderRadius: 50,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 6,
    minHeight: 48,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  icon: {
    fontSize: 18,
    fontFamily: 'Nunito_700Bold',
  },
  label: {
    color: COLORS.turnBarText,
    fontSize: 16,
    fontFamily: 'Nunito_700Bold',
    letterSpacing: 0.3,
  },
  spacer: {
    fontSize: 16,
    opacity: 0,
  },
});
