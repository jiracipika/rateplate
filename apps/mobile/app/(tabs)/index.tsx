import RatingCard from '@/src/components/RatingCard';
import { getRatings } from '@/src/data/storage';
import type { PlateRating } from '@/src/types';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SEED_FEED: PlateRating[] = [
  {
    id: 'seed-1',
    dishName: 'Wagyu Beef Tartare',
    restaurantName: 'Nobu',
    presentationRating: 5,
    tasteRating: 5,
    overallRating: 5,
    notes: 'Immaculate plating — geometric precision.',
    date: new Date(Date.now() - 1 * 86400000).toISOString(),
    userId: 'local',
  },
  {
    id: 'seed-2',
    dishName: 'Truffle Risotto',
    restaurantName: 'Le Bernardin',
    presentationRating: 4,
    tasteRating: 5,
    overallRating: 5,
    notes: 'Silky texture, earthy aroma.',
    date: new Date(Date.now() - 2 * 86400000).toISOString(),
    userId: 'local',
  },
  {
    id: 'seed-3',
    dishName: 'Sakura Duck Breast',
    restaurantName: 'Alinea',
    presentationRating: 5,
    tasteRating: 4,
    overallRating: 4,
    notes: 'Artistic presentation worth the price.',
    date: new Date(Date.now() - 4 * 86400000).toISOString(),
    userId: 'local',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const [ratings, setRatings] = useState<PlateRating[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const stored = await getRatings();
    setRatings(stored.length > 0 ? stored : SEED_FEED);
  }, []);

  useEffect(() => { load(); }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.logo}>🍽️</Text>
        <Text style={styles.title}>RatePlate</Text>
        <Text style={styles.tagline}>Rate plating, not just taste</Text>
      </View>

      <FlatList
        data={ratings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RatingCard rating={item} onPress={() => router.push(`/detail/${item.id}`)} />
        )}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="rgba(235,235,245,0.4)"
          />
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🍴</Text>
            <Text style={styles.emptyText}>No plates rated yet.</Text>
            <Text style={styles.emptyHint}>Tap ⭐ to add your first rating.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#000' },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  logo: { fontSize: 36, marginBottom: 4 },
  title: {
    fontSize: 28,
    fontFamily: 'Inter_700Bold',
    color: '#EBEBF5',
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(235,235,245,0.5)',
    marginTop: 2,
  },
  list: { padding: 16, paddingBottom: 32 },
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
