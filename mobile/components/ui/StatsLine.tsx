import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, Stats } from '@/src/game/types';

interface StatsLineProps {
  stats: Stats;
}

export default function StatsLine({ stats }: StatsLineProps) {
  return (
    <View style={styles.pill}>
      <Text style={styles.text}>
        <Text style={[styles.num, { color: COLORS.pillMint }]}>{stats.wins}</Text>
        <Text style={styles.sep}>W  ·  </Text>
        <Text style={[styles.num, { color: COLORS.pillPink }]}>{stats.losses}</Text>
        <Text style={styles.sep}>L  ·  </Text>
        <Text style={[styles.num, { color: COLORS.pillYellow }]}>{stats.draws}</Text>
        <Text style={styles.sep}>D</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    backgroundColor: COLORS.boardFrame,
    borderRadius: 50,
    paddingVertical: 8,
    paddingHorizontal: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  text: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 15,
  },
  num: {
    fontSize: 16,
    fontFamily: 'Nunito_700Bold',
  },
  sep: {
    color: COLORS.titleText,
    fontFamily: 'Nunito_500Medium',
    fontSize: 14,
  },
});
