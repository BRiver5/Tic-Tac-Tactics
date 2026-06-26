import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
} from 'react-native-reanimated';
import ScreenBackground from '@/components/ui/ScreenBackground';
import TacticButton from '@/components/ui/TacticButton';
import { useApp } from '@/src/game/AppContext';
import { COLORS, GameMode, Outcome } from '@/src/game/types';

type ResultParams = {
  outcome: Outcome;
  mode: GameMode;
  winner?: string;
};

const OUTCOME_LABEL: Record<Outcome, string> = {
  win: 'You Win!',
  loss: 'CPU Wins',
  draw: "It's a Draw",
};

const OUTCOME_COLOR: Record<Outcome, string> = {
  win: COLORS.pillMint,
  loss: COLORS.pillPink,
  draw: COLORS.pillYellow,
};

const OUTCOME_EMOJI: Record<Outcome, string> = {
  win: '🎉',
  loss: '😅',
  draw: '🤝',
};

export default function ResultScreen() {
  const router = useRouter();
  const { outcome, mode, winner } = useLocalSearchParams<ResultParams>();
  const { recordAndSyncMatch } = useApp();
  const recorded = useRef(false);

  const safeOutcome: Outcome = outcome === 'win' || outcome === 'loss' ? outcome : 'draw';
  const safeMode: GameMode = mode === '2player' ? '2player' : 'cpu';

  useEffect(() => {
    if (!recorded.current) {
      recorded.current = true;
      let finalOutcome = safeOutcome;
      if (safeMode === '2player' && winner) {
        finalOutcome = 'win';
      }
      recordAndSyncMatch(safeMode, finalOutcome);
    }
  }, []);

  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withDelay(100, withSpring(1, { damping: 10, stiffness: 180 }));
    opacity.value = withDelay(100, withSpring(1, { damping: 14, stiffness: 200 }));
  }, []);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const label =
    safeMode === '2player' && winner
      ? `Player ${winner} Wins!`
      : OUTCOME_LABEL[safeOutcome];

  return (
    <ScreenBackground showStickers>
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <Animated.View style={[styles.card, cardStyle]}>
            <Text style={styles.emoji}>{OUTCOME_EMOJI[safeOutcome]}</Text>
            <Text style={[styles.outcome, { color: OUTCOME_COLOR[safeOutcome] }]}>
              {label}
            </Text>

            <View style={styles.buttons}>
              <TacticButton
                label="Rematch"
                onPress={() => router.replace(`/game?mode=${safeMode}`)}
                backgroundColor={COLORS.pillMint}
                textColor={COLORS.navyText}
                style={styles.btn}
              />
              <TacticButton
                label="Back to Menu"
                onPress={() => router.replace('/')}
                backgroundColor={COLORS.boardFrame}
                textColor={COLORS.titleText}
                style={styles.btn}
              />
            </View>
          </Animated.View>
        </View>
      </SafeAreaView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: COLORS.boardFrame,
    borderRadius: 28,
    padding: 36,
    alignItems: 'center',
    gap: 20,
    width: '100%',
    maxWidth: 340,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 14,
  },
  emoji: {
    fontSize: 56,
  },
  outcome: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 36,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 4,
  },
  buttons: {
    gap: 14,
    width: '100%',
    alignItems: 'center',
    marginTop: 8,
  },
  btn: {
    width: '100%',
  },
});
