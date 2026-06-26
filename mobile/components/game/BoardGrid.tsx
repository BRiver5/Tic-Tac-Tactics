import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, Board, Player } from '@/src/game/types';
import { BOARD_WIDTH, BOARD_INNER, BOARD_PADDING, CELL_GAP } from '@/src/game/constants';
import CellTile from './CellTile';
import WinLine from './WinLine';

interface BoardGridProps {
  board: Board;
  onCellPress: (index: number) => void;
  disabled: boolean;
  winLine: [number, number, number] | null;
}

export default function BoardGrid({ board, onCellPress, disabled, winLine }: BoardGridProps) {
  return (
    <View style={styles.card}>
      <View style={styles.grid}>
        <WinLine winLine={winLine} />
        {board.map((piece, i) => (
          <CellTile
            key={i}
            index={i}
            piece={piece}
            cellNumber={i + 1}
            onPress={onCellPress}
            disabled={disabled}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: BOARD_WIDTH,
    backgroundColor: COLORS.boardFrame,
    borderRadius: 24,
    padding: BOARD_PADDING,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
  },
  grid: {
    width: BOARD_INNER,
    height: BOARD_INNER,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: CELL_GAP,
    position: 'relative',
  },
});
