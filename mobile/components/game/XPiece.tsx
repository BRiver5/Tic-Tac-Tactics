import React from 'react';
import Svg, { Line } from 'react-native-svg';
import { COLORS } from '@/src/game/types';

interface XPieceProps {
  size: number;
}

export default function XPiece({ size }: XPieceProps) {
  const pad = size * 0.22;
  const sw = size * 0.14;

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Line
        x1={pad}
        y1={pad}
        x2={size - pad}
        y2={size - pad}
        stroke={COLORS.pieceX}
        strokeWidth={sw}
        strokeLinecap="round"
      />
      <Line
        x1={size - pad}
        y1={pad}
        x2={pad}
        y2={size - pad}
        stroke={COLORS.pieceX}
        strokeWidth={sw}
        strokeLinecap="round"
      />
    </Svg>
  );
}
