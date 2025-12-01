// src/screens/HomeScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import Header from '../components/Header';
import FlowerCard from '../components/FlowerCard';
import { getFlowers } from '../utils/apiHelpers';
import { supabase } from '../api/supabase';
import { COLORS } from '../theme';

export default function HomeScreen({ navigation }) {
  const [flowers, setFlowers] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchFlowers() {
    setLoading(true);
    const { data, error } = await supabase.from('flowers').select('*').order('name', { ascending: true });
    if (!error) setFlowers(data);
    setLoading(false);
  }

  useEffect(() => { fetchFlowers(); }, []);

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      <Header title="Katalog Bunga" />
      <ScrollView style={{ padding: 16 }}>
        <Text style={{ color: COLORS.accent, fontSize: 18, fontWeight: '700', marginBottom: 12 }}>Populer</Text>
        {loading ? <ActivityIndicator color={COLORS.accent} /> :
          flowers.slice(0, 6).map(f => (
            <FlowerCard key={f.id} flower={f} onPress={() => navigation.navigate('Catalog', { screen: 'FlowerDetail', params: { id: f.id } })} />
          ))
        }
      </ScrollView>
    </View>
  );
}
