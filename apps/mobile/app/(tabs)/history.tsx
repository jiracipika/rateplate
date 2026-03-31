import RatingCard from '@/src/components/RatingCard';
import { deleteRating, getRatings } from '@/src/data/storage';
import type { PlateRating } from '@/src/types';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HistoryScreen() {
  const [ratings, setRatings] = useState<PlateRating[]>([]);

  const load = useCallback(async () => {
    const all = await getRatings();
    setRatings(all);
  }, []);

  useFocusEffect(load);

  const handleDelete = useCallback(
    (id: string, name: string) => {
      Alert.alert('Delete Rating', `Remove rating for "${name}"?`, [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteRating(id);
            await load();
          },
        },
      ]);
    },
    [load],
  );

  const totalRatings = ratings.length;
  const avgPresentation =
    totalRatings > 0
      ? (ratings.reduce((s, r) => s + r.presentationRating, 0) / totalRatings).toFixed(1)
      : '—';
  const avgTaste =
    totalRatings > 0
      ? (ratings.reduce((s, r) => s + r.tasteRating, 0) / totalRatings).toFixed(1)
      : '—';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>History</Text>
        {totalRatings > 0 && (
          <View style={styles.stats}>
            <StatChip label="Plates" value={String(totalRatings)} color="#EBEBF5" />
            <StatChip label="Avg Plating" value={avgPresentation} color="#0A84FF" />
            <StatChip label="Avg Taste" value={avgTaste} color="#30D158" />
          </View>
        )}
      </View>

      <FlatList
        data={ratings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <RatingCard rating={item} />
            <Text
              style={styles.deleteBtn}
              onPress={() => handleDelete(item.id, item.dishName)}
            >
              Delete
            </Text>
          </View>
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>📋</Text>
            <Text style={styles.emptyText}>No ratings yet.</Text>
            <Text style={styles.emptyHint}>Tap ⭐ Rate to log your first plate.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

function StatChip({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={styles.chip}>
      <Text style={[styles.chipValue, { color }]}>{value}</Text>
      <Text style={styles.chipLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#000' },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.08)',
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter_700Bold',
    color: '#EBEBF5',
    letterSpacing: -0.5,
  },
  stats: { flexDirection: 'row', gap: 10 },
  chip: {
    flex: 1,
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
    gap: 2,
  },
  chipValue: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
  },
  chipLabel: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(235,235,245,0.45)',
  },
  list: { padding: 16, paddingBottom: 32 },
  cardWrap: { marginBottom: 4 },
  deleteBtn: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: '#FF453A',
    textAlign: 'right',
    paddingRight: 4,
    paddingBottom: 12,
  },
  empty: { alignItems: 'center', paddingTop: 60, gap: 8 },
  emptyEmoji: { fontSize: 48 },
  emptyText: {
    fontSize: 17,
    fontFamily: 'Inter_600SemiBold',
    color: '#EBEBF5',
  },
  emptyHint: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(235,235,245,0.45)',
  },
});
