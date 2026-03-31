import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

interface Props {
  value: number;
  onChange?: (v: number) => void;
  size?: number;
  color?: string;
}

export default function StarRating({ value, onChange, size = 28, color = '#FFD60A' }: Props) {
  return (
    <View style={styles.row}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Pressable
          key={star}
          onPress={() => onChange?.(star)}
          style={{ padding: 2 }}
          hitSlop={6}
        >
          <View
            style={[
              styles.star,
              { width: size, height: size, borderRadius: size / 5 },
              star <= value ? { backgroundColor: color } : styles.empty,
            ]}
          />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 4,
  },
  star: {
    backgroundColor: '#2C2C2E',
  },
  empty: {
    backgroundColor: '#2C2C2E',
    borderWidth: 1,
    borderColor: '#3A3A3C',
  },
});
