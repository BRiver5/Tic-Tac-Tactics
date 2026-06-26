import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import Svg, { Line } from 'react-native-svg';
import { CELL_SIZE, CELL_GAP, BOARD_INNER } from '@/src/game/constants';

const AnimatedLine = Animated.createAnimatedComponent(Line);

function cellCenter(idx: number): { x: number; y: number } {
  const col = idx % 3;
  const row = Math.floor(idx / 3);
  return {
    x: col * (CELL_SIZE + CELL_GAP) + CELL_SIZE / 2,
    y: row * (CELL_SIZE + CELL_GAP) + CELL_SIZE / 2,
  };
}

function lineLength(x1: number, y1: number, x2: number, y2: number): number {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

interface WinLineProps {
  winLine: [number, number, number] | null;
}

export default function WinLine({ winLine }: WinLineProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    if (winLine) {
      progress.value = 0;
      progress.value = withTiming(1, {
        duration: 380,
        easing: Easing.out(Easing.quad),
      });
    } else {
      progress.value = 0;
    }
  }, [winLine]);

  const { x1, y1, x2, y2, len } = React.useMemo(() => {
    if (!winLine) return { x1: 0, y1: 0, x2: 0, y2: 0, len: 0 };
    const start = cellCenter(winLine[0]);
    const end = cellCenter(winLine[2]);
    const l = lineLength(start.x, start.y, end.x, end.y);
    return { x1: start.x, y1: start.y, x2: end.x, y2: end.y, len: l };
  }, [winLine]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: len * (1 - progress.value),
  }));

  if (!winLine) return null;

  return (
    <Svg
      width={BOARD_INNER}
      height={BOARD_INNER}
      style={[StyleSheet.absoluteFill, { zIndex: 10 }]}
    >
      <AnimatedLine
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="rgba(255,255,255,0.85)"
        strokeWidth={7}
        strokeLinecap="round"
        strokeDasharray={len}
        animatedProps={animatedProps}
      />
    </Svg>
  );
}
