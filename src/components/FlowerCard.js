// src/components/FlowerCard.js
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../theme';

export default function FlowerCard({ flower, onPress }) {
  // flower: { id, name, category, image_url }
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image source={{ uri: flower.image_url }} style={styles.img} />
      <View style={styles.info}>
        <Text numberOfLines={1} style={styles.name}>{flower.name}</Text>
        <Text numberOfLines={1} style={styles.cat}>{flower.category}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 14,
    elevation: 2
  },
  img: { width: '100%', height: 160 },
  info: { padding: 12 },
  name: { color: COLORS.text, fontSize: 16, fontWeight: '700' },
  cat: { color: COLORS.muted, marginTop: 4 }
});
