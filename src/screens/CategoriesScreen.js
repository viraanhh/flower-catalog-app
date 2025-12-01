// src/screens/CategoriesScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { supabase } from '../api/supabase';
import FlowerCard from '../components/FlowerCard';
import { COLORS } from '../theme';

export default function CategoriesScreen({ navigation }) {
  const [cats, setCats] = useState([]);
  const [flowers, setFlowers] = useState([]);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('flowers').select('category');
      const unique = [...new Set((data || []).map(d => d.category))];
      setCats(unique);
    })();
  }, []);

  async function showCategory(cat) {
    const { data } = await supabase.from('flowers').select('*').eq('category', cat);
    setFlowers(data || []);
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background, padding: 16 }}>
      <Text style={{ color: COLORS.accent, fontWeight: '700', fontSize: 18, marginBottom: 12 }}>Kategori</Text>
      <FlatList
        horizontal
        data={cats}
        keyExtractor={item => item}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => showCategory(item)} style={{ padding: 10, marginRight: 8, backgroundColor: COLORS.card, borderRadius: 8 }}>
            <Text style={{ color: COLORS.text }}>{item}</Text>
          </TouchableOpacity>
        )}
      />

      <View style={{ marginTop: 16 }}>
        {flowers.map(f => <FlowerCard key={f.id} flower={f} onPress={() => navigation.navigate('FlowerDetail', { id: f.id })} />)}
      </View>
    </View>
  );
}
