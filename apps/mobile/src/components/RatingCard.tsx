import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { PlateRating } from '../types';

interface Props {
  rating: PlateRating;
  onPress?: () => void;
}

const COLORS = ['#FF453A', '#FF9F0A', '#30D158', '#0A84FF', '#BF5AF2', '#FF375F'];

function placeholderColor(seed: string) {
  let n = 0;
  for (let i = 0; i < seed.length; i++) n += seed.charCodeAt(i);
  return COLORS[n % COLORS.length];
}

export default function RatingCard({ rating, onPress }: Props) {
  const color = placeholderColor(rating.id);
  const dateStr = new Date(rating.date).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });

  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]} onPress={onPress}>
      {rating.photoUri ? (
        <Image source={{ uri: rating.photoUri }} style={styles.image} />
      ) : (
        <View style={[styles.image, { backgroundColor: color + '33' }]}>
          <Text style={[styles.plateEmoji]}>🍽️</Text>
        </View>
      )}
      <View style={styles.body}>
        <Text style={styles.dish} numberOfLines={1}>{rating.dishName}</Text>
        <Text style={styles.restaurant} numberOfLines={1}>{rating.restaurantName}</Text>
        <View style={styles.scores}>
          <ScorePill label="Plating" value={rating.presentationRating} color="#0A84FF" />
          <ScorePill label="Taste" value={rating.tasteRating} color="#30D158" />
          <ScorePill label="Overall" value={rating.overallRating} color="#FF9F0A" />
        </View>
        <Text style={styles.date}>{dateStr}</Text>
      </View>
    </Pressable>
  );
}

function ScorePill({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={[styles.pill, { backgroundColor: color + '22' }]}>
      <Text style={[styles.pillScore, { color }]}>{value}</Text>
      <Text style={styles.pillLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
  },
  pressed: { opacity: 0.75 },
  image: {
    width: 96,
    height: 96,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plateEmoji: { fontSize: 32 },
  body: {
    flex: 1,
    padding: 12,
    gap: 2,
  },
  dish: {
    fontSize: 15,
    fontWeight: '600',
    color: '#EBEBF5',
    marginBottom: 1,
  },
  restaurant: {
    fontSize: 13,
    color: 'rgba(235,235,245,0.55)',
    marginBottom: 6,
  },
  scores: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 6,
  },
  pill: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 3,
  },
  pillScore: { fontSize: 13, fontWeight: '700' },
  pillLabel: { fontSize: 11, color: 'rgba(235,235,245,0.5)' },
  date: { fontSize: 11, color: 'rgba(235,235,245,0.35)' },
});
