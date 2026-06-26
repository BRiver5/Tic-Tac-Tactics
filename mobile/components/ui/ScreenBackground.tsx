import React from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import Svg, { Line, G } from 'react-native-svg';
import { COLORS } from '@/src/game/types';

const { width: W, height: H } = Dimensions.get('window');
const SPACING = 28;

function GridPattern() {
  const hLines: React.ReactElement[] = [];
  const vLines: React.ReactElement[] = [];

  for (let y = 0; y < H; y += SPACING) {
    hLines.push(
      <Line key={`h${y}`} x1={0} y1={y} x2={W} y2={y} stroke={COLORS.bgGrid} strokeWidth={1} />
    );
  }
  for (let x = 0; x < W; x += SPACING) {
    vLines.push(
      <Line key={`v${x}`} x1={x} y1={0} x2={x} y2={H} stroke={COLORS.bgGrid} strokeWidth={1} />
    );
  }

  return (
    <Svg width={W} height={H} style={StyleSheet.absoluteFill}>
      <G opacity={0.4}>
        {hLines}
        {vLines}
      </G>
    </Svg>
  );
}

// Floating decorative stickers
function StarSticker({ x, y, size = 44 }: { x: number; y: number; size?: number }) {
  return (
    <View style={[styles.sticker, { left: x, top: y, width: size, height: size, backgroundColor: COLORS.pillYellow }]}>
      <Svg width={size} height={size} viewBox="0 0 44 44">
        <G fill={COLORS.navyText} transform={`translate(22,22)`}>
          <Line x1={0} y1={-14} x2={0} y2={14} stroke={COLORS.navyText} strokeWidth={3} strokeLinecap="round" />
          <Line x1={-14} y1={0} x2={14} y2={0} stroke={COLORS.navyText} strokeWidth={3} strokeLinecap="round" />
          <Line x1={-10} y1={-10} x2={10} y2={10} stroke={COLORS.navyText} strokeWidth={3} strokeLinecap="round" />
          <Line x1={10} y1={-10} x2={-10} y2={10} stroke={COLORS.navyText} strokeWidth={3} strokeLinecap="round" />
        </G>
      </Svg>
    </View>
  );
}

function HeartSticker({ x, y, size = 44 }: { x: number; y: number; size?: number }) {
  return (
    <View style={[styles.sticker, { left: x, top: y, width: size, height: size, backgroundColor: COLORS.pillPink }]}>
      <Svg width={size} height={size} viewBox="0 0 44 44">
        <G stroke={COLORS.navyText} strokeWidth={2.5} fill={COLORS.navyText} fillOpacity={0.25}>
          <Line x1={22} y1={14} x2={22} y2={32} strokeWidth={3} strokeLinecap="round" />
          <Line x1={14} y1={22} x2={30} y2={22} strokeWidth={3} strokeLinecap="round" />
        </G>
      </Svg>
    </View>
  );
}

function LeafSticker({ x, y, size = 44 }: { x: number; y: number; size?: number }) {
  return (
    <View style={[styles.sticker, { left: x, top: y, width: size, height: size, backgroundColor: COLORS.pillMint }]}>
      <Svg width={size} height={size} viewBox="0 0 44 44">
        <G stroke={COLORS.navyText} strokeWidth={2.5} strokeLinecap="round">
          <Line x1={22} y1={32} x2={22} y2={14} />
          <Line x1={14} y1={22} x2={22} y2={14} />
          <Line x1={30} y1={22} x2={22} y2={14} />
        </G>
      </Svg>
    </View>
  );
}

function XSticker({ x, y, size = 44 }: { x: number; y: number; size?: number }) {
  return (
    <View style={[styles.sticker, { left: x, top: y, width: size, height: size, backgroundColor: '#B8D4F0' }]}>
      <Svg width={size} height={size} viewBox="0 0 44 44">
        <G stroke={COLORS.navyText} strokeWidth={3} strokeLinecap="round">
          <Line x1={14} y1={14} x2={30} y2={30} />
          <Line x1={30} y1={14} x2={14} y2={30} />
        </G>
      </Svg>
    </View>
  );
}

interface ScreenBackgroundProps {
  children: React.ReactNode;
  showStickers?: boolean;
}

export default function ScreenBackground({ children, showStickers = false }: ScreenBackgroundProps) {
  return (
    <View style={styles.container}>
      <GridPattern />
      {showStickers && (
        <>
          <StarSticker x={W * 0.05} y={H * 0.12} size={48} />
          <HeartSticker x={W * 0.78} y={H * 0.08} size={44} />
          <LeafSticker x={W * 0.72} y={H * 0.72} size={50} />
          <XSticker x={W * 0.04} y={H * 0.65} size={44} />
          <StarSticker x={W * 0.82} y={H * 0.42} size={40} />
          <LeafSticker x={W * 0.1} y={H * 0.38} size={38} />
        </>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  sticker: {
    position: 'absolute',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 5,
  },
});
