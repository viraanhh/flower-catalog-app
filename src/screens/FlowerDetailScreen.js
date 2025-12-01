import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { supabase } from '../api/supabase';
import { COLORS } from '../theme';

export default function FlowerDetailScreen({ route }) {
  const { id } = route.params || {};
  const [flower, setFlower] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  // Load flower data + comments + favorite status
  useEffect(() => {
    (async () => {
      if (!id) return;

      const { data } = await supabase.from('flowers').select('*').eq('id', id).single();
      setFlower(data);

      const { data: c } = await supabase.from('comments')
        .select('*')
        .eq('flower_id', id)
        .order('created_at', { ascending: false });
      setComments(c || []);

      const { data: fav } = await supabase
        .from('favorites')
        .select('*')
        .eq('flower_id', id)
        .maybeSingle();

      setIsFavorite(!!fav);
    })();
  }, [id]);

  // Add comment
  async function handleAddComment() {
    if (!commentText) return;

    await supabase.from('comments').insert({
      flower_id: id,
      name: 'Anonymous',
      comment: commentText
    });

    const { data: c } = await supabase
      .from('comments')
      .select('*')
      .eq('flower_id', id)
      .order('created_at', { ascending: false });

    setComments(c || []);
    setCommentText('');
  }

  // Favorite Handler
  async function toggleFavorite() {
    if (isFavorite) {
      await supabase.from('favorites').delete().eq('flower_id', id);
      setIsFavorite(false);
    } else {
      await supabase.from('favorites').insert({ flower_id: id });
      setIsFavorite(true);
    }
  }

  if (!flower) {
    return (
      <View style={{ padding: 16 }}>
        <Text style={{ color: COLORS.muted }}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: COLORS.background }}>
      <Image
        source={{ uri: flower.image_url }}
        style={{ width: '100%', height: 300, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 }}
      />

      <View style={{ padding: 16 }}>
        <Text style={{ color: COLORS.text, fontSize: 26, fontWeight: '900' }}>
          {flower.name}
        </Text>
        <Text style={{ color: COLORS.muted, marginBottom: 8 }}>{flower.category}</Text>

        <Text style={{ color: COLORS.text, marginBottom: 12 }}>{flower.description}</Text>

        <Text style={{ color: COLORS.text, fontWeight: '700', fontSize: 16 }}>Cara Perawatan</Text>
        <Text style={{ color: COLORS.muted, marginBottom: 12 }}>{flower.care}</Text>

        {/* FAVORITE BUTTON */}
        <TouchableOpacity
          onPress={toggleFavorite}
          style={{
            backgroundColor: isFavorite ? '#d9534f' : COLORS.accent,
            padding: 12,
            borderRadius: 10,
            alignItems: 'center',
            marginBottom: 16
          }}
        >
          <Text style={{ color: '#fff', fontWeight: '700' }}>
            {isFavorite ? 'Hapus dari Favorit' : 'Tambahkan ke Favorit'}
          </Text>
        </TouchableOpacity>

        {/* COMMENTS */}
        <View>
          <Text style={{ color: COLORS.text, fontSize: 16, fontWeight: '700' }}>Komentar</Text>

          {comments.map(c => (
            <View
              key={c.id}
              style={{
                marginTop: 10,
                padding: 10,
                backgroundColor: COLORS.card,
                borderRadius: 10
              }}
            >
              <Text style={{ color: COLORS.text, fontWeight: '700' }}>{c.name}</Text>
              <Text style={{ color: COLORS.muted }}>{c.comment}</Text>
            </View>
          ))}

          <TextInput
            value={commentText}
            onChangeText={setCommentText}
            placeholder="Tulis komentar..."
            placeholderTextColor={COLORS.muted}
            style={{
              backgroundColor: COLORS.card,
              marginTop: 12,
              padding: 10,
              borderRadius: 10,
              color: COLORS.text
            }}
          />

          <TouchableOpacity
            onPress={handleAddComment}
            style={{
              marginTop: 10,
              backgroundColor: COLORS.accent,
              padding: 12,
              borderRadius: 10,
              alignItems: 'center'
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '700' }}>Kirim Komentar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
