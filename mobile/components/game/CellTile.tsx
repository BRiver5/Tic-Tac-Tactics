import React, { useEffect } from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { COLORS, Player } from '@/src/game/types';
import { CELL_SIZE } from '@/src/game/constants';
import XPiece from './XPiece';
import OPiece from './OPiece';

interface CellTileProps {
  index: number;
  piece: Player | null;
  cellNumber: number;
  onPress: (index: number) => void;
  disabled: boolean;
}

const PIECE_SIZE = CELL_SIZE * 0.56;
const POP_EASING = Easing.out(Easing.back(1.4));

export default function CellTile({ index, piece, cellNumber, onPress, disabled }: CellTileProps) {
  const scale = useSharedValue(0);

  useEffect(() => {
    if (piece !== null) {
      scale.value = 0;
      scale.value = withTiming(1, { duration: 200, easing: POP_EASING });
    } else {
      scale.value = 0;
    }
  }, [piece]);

  const pieceAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPress={() => onPress(index)}
      disabled={disabled || piece !== null}
      style={({ pressed }) => [
        styles.cell,
        pressed && !piece && styles.cellPressed,
      ]}
    >
      <View style={styles.inner}>
        {piece === null ? (
          <Text style={styles.cellNumber}>{cellNumber}</Text>
        ) : (
          <Animated.View style={[styles.pieceWrapper, pieceAnimStyle]}>
            {piece === 'X' ? (
              <XPiece size={PIECE_SIZE} />
            ) : (
              <OPiece size={PIECE_SIZE} />
            )}
          </Animated.View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    backgroundColor: COLORS.cellFill,
    borderRadius: 12,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.cellEdge,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 4,
    elevation: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellPressed: {
    opacity: 0.75,
  },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  cellNumber: {
    color: COLORS.cellNumber,
    fontSize: 20,
    fontFamily: 'Nunito_700Bold',
    opacity: 0.7,
  },
  pieceWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
