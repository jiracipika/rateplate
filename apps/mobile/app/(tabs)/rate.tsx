import StarRating from '@/src/components/StarRating';
import { addRating, generateId, getRestaurants } from '@/src/data/storage';
import type { Restaurant } from '@/src/types';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function Label({ children }: { children: string }) {
  return <Text style={styles.label}>{children}</Text>;
}

export default function RateScreen() {
  const [dishName, setDishName] = useState('');
  const [restaurantName, setRestaurantName] = useState('');
  const [notes, setNotes] = useState('');
  const [presentation, setPresentation] = useState(0);
  const [taste, setTaste] = useState(0);
  const [photoUri, setPhotoUri] = useState<string | undefined>();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getRestaurants().then(setRestaurants);
  }, []);

  const suggestions = restaurantName.trim()
    ? restaurants.filter((r) =>
        r.name.toLowerCase().includes(restaurantName.toLowerCase()),
      )
    : [];

  const pickPhoto = useCallback(async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Allow photo access to attach a plate photo.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.85,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!result.canceled) setPhotoUri(result.assets[0].uri);
  }, []);

  const overall = presentation > 0 && taste > 0
    ? Math.round((presentation + taste) / 2)
    : 0;

  const canSave = dishName.trim().length > 0 && restaurantName.trim().length > 0 && presentation > 0 && taste > 0;

  const handleSave = useCallback(async () => {
    if (!canSave) {
      Alert.alert('Fill in the details', 'Please enter a dish name, restaurant, and at least one star rating.');
      return;
    }
    await addRating({
      id: generateId(),
      dishName: dishName.trim(),
      restaurantName: restaurantName.trim(),
      presentationRating: presentation,
      tasteRating: taste,
      overallRating: overall,
      notes: notes.trim() || undefined,
      photoUri,
      date: new Date().toISOString(),
      userId: 'local',
    });
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSaved(true);
    // reset
    setDishName('');
    setRestaurantName('');
    setNotes('');
    setPresentation(0);
    setTaste(0);
    setPhotoUri(undefined);
    setTimeout(() => setSaved(false), 2500);
  }, [canSave, dishName, restaurantName, presentation, taste, overall, notes, photoUri]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Rate a Plate</Text>
          <Text style={styles.subtitle}>Judge the plating first.</Text>

          {/* Photo */}
          <Pressable style={styles.photoPicker} onPress={pickPhoto}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.photo} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Text style={styles.photoIcon}>📷</Text>
                <Text style={styles.photoHint}>Add plate photo</Text>
              </View>
            )}
          </Pressable>

          {/* Dish */}
          <Label>Dish Name *</Label>
          <TextInput
            style={styles.input}
            placeholder="e.g. Wagyu Beef Tartare"
            placeholderTextColor="rgba(235,235,245,0.3)"
            value={dishName}
            onChangeText={setDishName}
            returnKeyType="next"
          />

          {/* Restaurant */}
          <Label>Restaurant *</Label>
          <TextInput
            style={styles.input}
            placeholder="e.g. Nobu"
            placeholderTextColor="rgba(235,235,245,0.3)"
            value={restaurantName}
            onChangeText={(t) => { setRestaurantName(t); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            returnKeyType="next"
          />
          {showSuggestions && suggestions.length > 0 && (
            <View style={styles.suggestions}>
              {suggestions.slice(0, 4).map((r) => (
                <Pressable
                  key={r.id}
                  style={({ pressed }) => [styles.suggestion, pressed && { opacity: 0.7 }]}
                  onPress={() => { setRestaurantName(r.name); setShowSuggestions(false); }}
                >
                  <Text style={styles.suggestionText}>{r.name}</Text>
                  <Text style={styles.suggestionCuisine}>{r.cuisine}</Text>
                </Pressable>
              ))}
            </View>
          )}

          {/* Ratings */}
          <Label>Plating / Presentation *</Label>
          <StarRating value={presentation} onChange={setPresentation} size={36} color="#0A84FF" />

          <Label>Taste *</Label>
          <StarRating value={taste} onChange={setTaste} size={36} color="#30D158" />

          {overall > 0 && (
            <View style={styles.overallRow}>
              <Text style={styles.overallLabel}>Overall Score</Text>
              <Text style={styles.overallScore}>{overall} / 5</Text>
            </View>
          )}

          {/* Notes */}
          <Label>Notes</Label>
          <TextInput
            style={[styles.input, styles.notesInput]}
            placeholder="What made the plating special?"
            placeholderTextColor="rgba(235,235,245,0.3)"
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />

          {/* Save */}
          <Pressable
            style={({ pressed }) => [
              styles.saveBtn,
              !canSave && styles.saveBtnDisabled,
              pressed && { opacity: 0.85 },
            ]}
            onPress={handleSave}
            disabled={!canSave}
          >
            <Text style={styles.saveBtnText}>{saved ? '✓ Saved!' : 'Save Rating'}</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#000' },
  scroll: { padding: 20, paddingBottom: 48, gap: 8 },
  title: {
    fontSize: 28,
    fontFamily: 'Inter_700Bold',
    color: '#EBEBF5',
    letterSpacing: -0.5,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(235,235,245,0.45)',
    marginBottom: 20,
  },
  photoPicker: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#1C1C1E',
  },
  photo: { width: '100%', height: '100%' },
  photoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  photoIcon: { fontSize: 36 },
  photoHint: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: 'rgba(235,235,245,0.45)',
  },
  label: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: 'rgba(235,235,245,0.55)',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: '#EBEBF5',
  },
  notesInput: { minHeight: 80, paddingTop: 12 },
  suggestions: {
    backgroundColor: '#2C2C2E',
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 4,
  },
  suggestion: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  suggestionText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#EBEBF5',
  },
  suggestionCuisine: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(235,235,245,0.45)',
  },
  overallRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 12,
  },
  overallLabel: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: 'rgba(235,235,245,0.6)',
  },
  overallScore: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: '#FF9F0A',
  },
  saveBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  saveBtnDisabled: { backgroundColor: '#2C2C2E' },
  saveBtnText: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: '#000',
  },
});
