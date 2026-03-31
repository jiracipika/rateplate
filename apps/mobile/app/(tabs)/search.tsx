import { getRestaurants } from '@/src/data/storage';
import type { Restaurant } from '@/src/types';
import { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CUISINE_COLORS: Record<string, string> = {
  Japanese: '#FF453A',
  French: '#0A84FF',
  'Modern American': '#30D158',
  'Asian Fusion': '#FF9F0A',
  British: '#BF5AF2',
};

function cuisineColor(cuisine: string) {
  return CUISINE_COLORS[cuisine] ?? '#636366';
}

function RestaurantRow({ item }: { item: Restaurant }) {
  const color = cuisineColor(item.cuisine);
  return (
    <Pressable style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]}>
      <View style={[styles.avatar, { backgroundColor: color + '33' }]}>
        <Text style={styles.avatarText}>{item.name[0]}</Text>
      </View>
      <View style={styles.rowBody}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.cuisine}>{item.cuisine}</Text>
        {item.address && <Text style={styles.address} numberOfLines={1}>{item.address}</Text>}
      </View>
      <View style={styles.rowRight}>
        <Text style={[styles.rating, { color }]}>★ {item.averageRating?.toFixed(1)}</Text>
        <Text style={styles.ratingCount}>{item.ratingCount} ratings</Text>
      </View>
    </Pressable>
  );
}

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

  const load = useCallback(async () => {
    const all = await getRestaurants();
    setRestaurants(all);
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = query.trim()
    ? restaurants.filter(
        (r) =>
          r.name.toLowerCase().includes(query.toLowerCase()) ||
          r.cuisine.toLowerCase().includes(query.toLowerCase()),
      )
    : restaurants;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.input}
            placeholder="Restaurants, cuisines…"
            placeholderTextColor="rgba(235,235,245,0.35)"
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RestaurantRow item={item} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🏠</Text>
            <Text style={styles.emptyText}>No restaurants found.</Text>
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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchIcon: { fontSize: 16 },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: '#EBEBF5',
  },
  list: { paddingVertical: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: '#EBEBF5',
  },
  rowBody: { flex: 1, gap: 1 },
  name: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    color: '#EBEBF5',
  },
  cuisine: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(235,235,245,0.5)',
  },
  address: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(235,235,245,0.35)',
  },
  rowRight: { alignItems: 'flex-end', gap: 2 },
  rating: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },
  ratingCount: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(235,235,245,0.35)',
  },
  empty: { alignItems: 'center', paddingTop: 60, gap: 8 },
  emptyEmoji: { fontSize: 40 },
  emptyText: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(235,235,245,0.45)',
  },
});
