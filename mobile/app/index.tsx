import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import ScreenBackground from '@/components/ui/ScreenBackground';
import StatsLine from '@/components/ui/StatsLine';
import { useApp } from '@/src/game/AppContext';
import { COLORS, Difficulty, GameMode } from '@/src/game/types';

const PRESS_IN_DURATION = 70;
const PRESS_OUT_DURATION = 110;
const EASE_OUT = Easing.out(Easing.quad);

const DIFF_OPTS: { key: Difficulty; label: string; color: string }[] = [
  { key: 'easy', label: 'Easy', color: COLORS.pillMint },
  { key: 'medium', label: 'Medium', color: COLORS.pillYellow },
  { key: 'hard', label: 'Hard', color: COLORS.pillPink },
];

function BigButton({
  label,
  subtitle,
  onPress,
  color,
  active = false,
}: {
  label: string;
  subtitle?: string;
  onPress: () => void;
  color: string;
  active?: boolean;
}) {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.bigBtnWrap, animStyle]}>
      <Pressable
        onPressIn={() => {
          scale.value = withTiming(0.96, { duration: PRESS_IN_DURATION, easing: EASE_OUT });
        }}
        onPressOut={() => {
          scale.value = withTiming(1, { duration: PRESS_OUT_DURATION, easing: EASE_OUT });
        }}
        onPress={onPress}
        style={[styles.bigBtn, { backgroundColor: color }, active && styles.bigBtnActive]}
      >
        <Text style={styles.bigBtnLabel}>{label}</Text>
        {subtitle ? <Text style={styles.bigBtnSub}>{subtitle}</Text> : null}
      </Pressable>
    </Animated.View>
  );
}

function DiffPill({
  label,
  color,
  onPress,
}: {
  label: string;
  color: string;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.diffPillWrap, animStyle]}>
      <Pressable
        onPressIn={() => {
          scale.value = withTiming(0.94, { duration: PRESS_IN_DURATION, easing: EASE_OUT });
        }}
        onPressOut={() => {
          scale.value = withTiming(1, { duration: PRESS_OUT_DURATION, easing: EASE_OUT });
        }}
        onPress={onPress}
        style={[styles.diffPill, { backgroundColor: color }]}
      >
        <Text style={styles.diffPillText}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

export default function MenuScreen() {
  const router = useRouter();
  const { stats, refreshStats } = useApp();
  const [cpuOpen, setCpuOpen] = useState(false);

  const diffOpacity = useSharedValue(0);
  const diffTranslateY = useSharedValue(10);

  useEffect(() => {
    refreshStats();
  }, []);

  useEffect(() => {
    if (cpuOpen) {
      diffOpacity.value = withTiming(1, { duration: 180, easing: EASE_OUT });
      diffTranslateY.value = withTiming(0, { duration: 180, easing: EASE_OUT });
    } else {
      diffOpacity.value = withTiming(0, { duration: 130, easing: EASE_OUT });
      diffTranslateY.value = withTiming(10, { duration: 130, easing: EASE_OUT });
    }
  }, [cpuOpen]);

  const diffAnimStyle = useAnimatedStyle(() => ({
    opacity: diffOpacity.value,
    transform: [{ translateY: diffTranslateY.value }],
  }));

  function startGame(mode: GameMode, difficulty: Difficulty = 'hard') {
    setCpuOpen(false);
    router.push(`/game?mode=${mode}&difficulty=${difficulty}`);
  }

  return (
    <ScreenBackground showStickers>
      <SafeAreaView style={styles.safe}>
        {/* ── Title + stats ── */}
        <View style={styles.top}>
          <View style={styles.titleArea}>
            <Text style={styles.titleLine1}>TIC TAC</Text>
            <Text style={styles.titleLine2}>TACTICS</Text>
            <Text style={styles.tagline}>Outsmart the grid.</Text>
          </View>
          <StatsLine stats={stats} />
        </View>

        {/* ── Bottom buttons ── */}
        <View style={styles.bottom}>
          {/* Difficulty row slides in above "vs CPU" */}
          <Animated.View
            style={[styles.diffRow, diffAnimStyle]}
            pointerEvents={cpuOpen ? 'auto' : 'none'}
          >
            {DIFF_OPTS.map((d) => (
              <DiffPill
                key={d.key}
                label={d.label}
                color={d.color}
                onPress={() => startGame('cpu', d.key)}
              />
            ))}
          </Animated.View>

          <BigButton
            label="Classic"
            subtitle="vs Easy CPU"
            color={COLORS.pillPink}
            onPress={() => startGame('cpu', 'easy')}
          />
          <BigButton
            label="2 Players"
            subtitle="Same device"
            color={COLORS.pillYellow}
            onPress={() => startGame('2player')}
          />
          <BigButton
            label="vs CPU"
            subtitle={cpuOpen ? 'Choose difficulty ↑' : 'Tap to choose difficulty'}
            color={COLORS.pillMint}
            onPress={() => setCpuOpen((v) => !v)}
            active={cpuOpen}
          />
        </View>
      </SafeAreaView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },

  top: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    paddingHorizontal: 24,
  },
  titleArea: {
    alignItems: 'center',
    gap: 2,
  },
  titleLine1: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 52,
    color: COLORS.titleText,
    letterSpacing: 3,
    textShadowColor: 'rgba(0,0,0,0.28)',
    textShadowOffset: { width: 2, height: 3 },
    textShadowRadius: 6,
  },
  titleLine2: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 52,
    color: COLORS.titleText,
    letterSpacing: 3,
    marginTop: -14,
    textShadowColor: 'rgba(0,0,0,0.28)',
    textShadowOffset: { width: 2, height: 3 },
    textShadowRadius: 6,
  },
  tagline: {
    fontFamily: 'Nunito_500Medium',
    fontSize: 14,
    color: COLORS.boardFrame,
    opacity: 0.8,
    marginTop: 6,
    letterSpacing: 0.5,
  },

  bottom: {
    paddingBottom: 32,
    paddingHorizontal: 20,
    gap: 10,
    alignItems: 'stretch',
  },

  diffRow: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    marginBottom: 2,
  },
  diffPillWrap: {},
  diffPill: {
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  diffPillText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 15,
    color: COLORS.navyText,
  },

  bigBtnWrap: {},
  bigBtn: {
    borderRadius: 18,
    paddingVertical: 20,
    paddingHorizontal: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 5,
  },
  bigBtnActive: {
    borderWidth: 2.5,
    borderColor: COLORS.boardFrame,
  },
  bigBtnLabel: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 20,
    color: COLORS.navyText,
    letterSpacing: 0.3,
  },
  bigBtnSub: {
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    color: COLORS.navyText,
    opacity: 0.6,
    marginTop: 2,
  },
});
