import React from 'react';
import Svg, { Circle } from 'react-native-svg';
import { COLORS } from '@/src/game/types';

interface OPieceProps {
  size: number;
}

export default function OPiece({ size }: OPieceProps) {
  const cx = size / 2;
  const r = size * 0.3;
  const sw = size * 0.12;

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle
        cx={cx}
        cy={cx}
        r={r}
        stroke={COLORS.pieceO}
        strokeWidth={sw}
        fill="none"
      />
    </Svg>
  );
}
