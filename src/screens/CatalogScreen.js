// src/screens/CatalogScreen.js
import React, { useEffect, useState } from 'react';
import { View, TextInput, FlatList, StyleSheet, ActivityIndicator, Text } from 'react-native';
import FlowerCard from '../components/FlowerCard';
import { COLORS } from '../theme';
import { supabase } from '../api/supabase';

export default function CatalogScreen({ navigation }) {
  const [flowers, setFlowers] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  async function fetchFlowers() {
    setLoading(true);
    const { data, error } = await supabase.from('flowers').select('*').order('name', { ascending: true });
    if (!error) setFlowers(data);
    setLoading(false);
  }

  useEffect(() => { fetchFlowers(); }, []);

  const filtered = flowers.filter(f => f.name.toLowerCase().includes(query.toLowerCase()) || f.category.toLowerCase().includes(query.toLowerCase()));

  if (loading) return <ActivityIndicator color={COLORS.accent} style={{ marginTop: 40 }} />;

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      <View style={{ padding: 16 }}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Cari bunga atau kategori..."
          placeholderTextColor={COLORS.muted}
          style={{ backgroundColor: COLORS.card, padding: 10, borderRadius: 8, color: COLORS.text }}
        />
      </View>

      {filtered.length === 0 ? (
        <View style={{ padding: 16 }}><Text style={{ color: COLORS.muted }}>Tidak ada hasil</Text></View>
      ) : (
        <FlatList
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
          data={filtered}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <FlowerCard flower={item} onPress={() => navigation.navigate('FlowerDetail', { id: item.id })} />}
        />
      )}
    </View>
  );
}
