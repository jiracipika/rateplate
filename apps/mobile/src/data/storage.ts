import AsyncStorage from '@react-native-async-storage/async-storage';
import type { PlateRating, Restaurant, UserProfile } from '../types';

const KEYS = {
  RATINGS: 'rateplate:ratings',
  RESTAURANTS: 'rateplate:restaurants',
  PROFILE: 'rateplate:profile',
} as const;

// ── Profile ───────────────────────────────────────────────────────────────────

export async function getProfile(): Promise<UserProfile> {
  const raw = await AsyncStorage.getItem(KEYS.PROFILE);
  if (raw) return JSON.parse(raw) as UserProfile;
  const defaultProfile: UserProfile = {
    id: 'local',
    username: 'foodlover',
    displayName: 'Food Lover',
    bio: 'Rating plates one dish at a time.',
    ratingsCount: 0,
    joinedDate: new Date().toISOString(),
  };
  await AsyncStorage.setItem(KEYS.PROFILE, JSON.stringify(defaultProfile));
  return defaultProfile;
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  await AsyncStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
}

// ── Ratings ───────────────────────────────────────────────────────────────────

export async function getRatings(): Promise<PlateRating[]> {
  const raw = await AsyncStorage.getItem(KEYS.RATINGS);
  return raw ? (JSON.parse(raw) as PlateRating[]) : [];
}

export async function addRating(rating: PlateRating): Promise<void> {
  const all = await getRatings();
  all.unshift(rating);
  await AsyncStorage.setItem(KEYS.RATINGS, JSON.stringify(all));
}

export async function deleteRating(id: string): Promise<void> {
  const all = await getRatings();
  const filtered = all.filter((r) => r.id !== id);
  await AsyncStorage.setItem(KEYS.RATINGS, JSON.stringify(filtered));
}

// ── Restaurants ───────────────────────────────────────────────────────────────

export async function getRestaurants(): Promise<Restaurant[]> {
  const raw = await AsyncStorage.getItem(KEYS.RESTAURANTS);
  if (raw) return JSON.parse(raw) as Restaurant[];
  // seed with sample data
  const seed: Restaurant[] = [
    { id: '1', name: 'Nobu', cuisine: 'Japanese', address: '105 Hudson St', averageRating: 4.8, ratingCount: 12 },
    { id: '2', name: 'Le Bernardin', cuisine: 'French', address: '155 W 51st St', averageRating: 4.9, ratingCount: 8 },
    { id: '3', name: 'Alinea', cuisine: 'Modern American', address: '1723 N Halsted St', averageRating: 4.7, ratingCount: 5 },
    { id: '4', name: 'Momofuku', cuisine: 'Asian Fusion', address: '171 First Ave', averageRating: 4.5, ratingCount: 20 },
    { id: '5', name: 'Per Se', cuisine: 'French', address: '10 Columbus Cir', averageRating: 4.6, ratingCount: 9 },
    { id: '6', name: 'The Fat Duck', cuisine: 'British', address: 'High St, Bray', averageRating: 4.8, ratingCount: 7 },
  ];
  await AsyncStorage.setItem(KEYS.RESTAURANTS, JSON.stringify(seed));
  return seed;
}

export async function saveRestaurants(restaurants: Restaurant[]): Promise<void> {
  await AsyncStorage.setItem(KEYS.RESTAURANTS, JSON.stringify(restaurants));
}

export async function addRestaurant(restaurant: Restaurant): Promise<void> {
  const all = await getRestaurants();
  all.push(restaurant);
  await AsyncStorage.setItem(KEYS.RESTAURANTS, JSON.stringify(all));
}

// ── Helpers ───────────────────────────────────────────────────────────────────

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
