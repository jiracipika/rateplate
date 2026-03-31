import { getProfile, getRatings, saveProfile } from '@/src/data/storage';
import type { UserProfile } from '@/src/types';
import * as Haptics from 'expo-haptics';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Alert,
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

export default function ProfileScreen() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Partial<UserProfile>>({});
  const [ratingCount, setRatingCount] = useState(0);

  const load = useCallback(async () => {
    const [p, ratings] = await Promise.all([getProfile(), getRatings()]);
    setProfile(p);
    setRatingCount(ratings.length);
  }, []);

  useFocusEffect(load);

  const startEdit = useCallback(() => {
    if (!profile) return;
    setDraft({ displayName: profile.displayName, username: profile.username, bio: profile.bio });
    setEditing(true);
  }, [profile]);

  const saveEdit = useCallback(async () => {
    if (!profile) return;
    const updated: UserProfile = {
      ...profile,
      displayName: draft.displayName?.trim() || profile.displayName,
      username: draft.username?.trim() || profile.username,
      bio: draft.bio?.trim(),
    };
    await saveProfile(updated);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setProfile(updated);
    setEditing(false);
  }, [profile, draft]);

  const cancelEdit = useCallback(() => setEditing(false), []);

  if (!profile) return null;

  const joinedYear = new Date(profile.joinedDate).getFullYear();
  const initial = profile.displayName[0]?.toUpperCase() ?? '?';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scroll}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Profile</Text>
            {!editing && (
              <Pressable onPress={startEdit} style={styles.editBtn}>
                <Text style={styles.editBtnText}>Edit</Text>
              </Pressable>
            )}
          </View>

          {/* Avatar */}
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initial}</Text>
            </View>
            {editing ? (
              <View style={styles.editFields}>
                <TextInput
                  style={styles.input}
                  value={draft.displayName}
                  onChangeText={(t) => setDraft((d) => ({ ...d, displayName: t }))}
                  placeholder="Display name"
                  placeholderTextColor="rgba(235,235,245,0.3)"
                />
                <TextInput
                  style={styles.input}
                  value={draft.username}
                  onChangeText={(t) => setDraft((d) => ({ ...d, username: t }))}
                  placeholder="Username"
                  placeholderTextColor="rgba(235,235,245,0.3)"
                  autoCapitalize="none"
                />
              </View>
            ) : (
              <View style={styles.nameWrap}>
                <Text style={styles.displayName}>{profile.displayName}</Text>
                <Text style={styles.username}>@{profile.username}</Text>
              </View>
            )}
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{ratingCount}</Text>
              <Text style={styles.statLabel}>Plates Rated</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{joinedYear}</Text>
              <Text style={styles.statLabel}>Member Since</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>🏆</Text>
              <Text style={styles.statLabel}>Plate Critic</Text>
            </View>
          </View>

          {/* Bio */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            {editing ? (
              <TextInput
                style={[styles.input, styles.bioInput]}
                value={draft.bio}
                onChangeText={(t) => setDraft((d) => ({ ...d, bio: t }))}
                placeholder="Tell the world what you love to rate…"
                placeholderTextColor="rgba(235,235,245,0.3)"
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            ) : (
              <Text style={styles.bio}>{profile.bio ?? 'No bio yet.'}</Text>
            )}
          </View>

          {/* Edit actions */}
          {editing && (
            <View style={styles.editActions}>
              <Pressable style={styles.saveBtn} onPress={saveEdit}>
                <Text style={styles.saveBtnText}>Save Changes</Text>
              </Pressable>
              <Pressable style={styles.cancelBtn} onPress={cancelEdit}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </Pressable>
            </View>
          )}

          {/* Danger zone */}
          {!editing && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Data</Text>
              <Pressable
                style={styles.dangerRow}
                onPress={() =>
                  Alert.alert('Clear All Data', 'This will delete all your ratings. Are you sure?', [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Clear', style: 'destructive' },
                  ])
                }
              >
                <Text style={styles.dangerText}>Clear All Ratings</Text>
                <Text style={styles.dangerChevron}>›</Text>
              </Pressable>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#000' },
  scroll: { padding: 20, paddingBottom: 48 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter_700Bold',
    color: '#EBEBF5',
    letterSpacing: -0.5,
  },
  editBtn: {
    backgroundColor: '#2C2C2E',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  editBtnText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#EBEBF5',
  },
  avatarWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#2C2C2E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontFamily: 'Inter_700Bold',
    color: '#EBEBF5',
  },
  nameWrap: { gap: 2 },
  displayName: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: '#EBEBF5',
  },
  username: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(235,235,245,0.5)',
  },
  editFields: { flex: 1, gap: 8 },
  input: {
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: '#EBEBF5',
  },
  bioInput: { minHeight: 72, paddingTop: 12 },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    paddingVertical: 16,
    marginBottom: 24,
  },
  statItem: { flex: 1, alignItems: 'center', gap: 3 },
  statValue: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    color: '#EBEBF5',
  },
  statLabel: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(235,235,245,0.45)',
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  section: { marginBottom: 24 },
  sectionTitle: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: 'rgba(235,235,245,0.45)',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  bio: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(235,235,245,0.7)',
    lineHeight: 22,
  },
  editActions: { gap: 10, marginBottom: 24 },
  saveBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  saveBtnText: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: '#000',
  },
  cancelBtn: {
    backgroundColor: '#1C1C1E',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: 'rgba(235,235,245,0.6)',
  },
  dangerRow: {
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dangerText: {
    fontSize: 15,
    fontFamily: 'Inter_500Medium',
    color: '#FF453A',
  },
  dangerChevron: {
    fontSize: 18,
    color: 'rgba(235,235,245,0.3)',
  },
});
