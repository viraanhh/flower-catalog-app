// src/screens/FavoritesScreen.js
import React, { useState, useCallback } from "react";
import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { supabase } from "../api/supabase";
import { COLORS } from "../theme";

export default function FavoritesScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  async function loadFavorites() {
    const { data, error } = await supabase
      .from("favorites")
      .select(`
        id,
        flower_id,
        flowers (*)
      `);

    if (!error) setFavorites(data || []);
  }

  if (!favorites.length) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: COLORS.muted }}>Belum ada bunga favorit.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={favorites}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ padding: 12 }}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={{
            backgroundColor: COLORS.card,
            borderRadius: 12,
            padding: 12,
            marginBottom: 12,
            flexDirection: "row",
            alignItems: "center",
          }}
          onPress={() =>
            navigation.navigate("Catalog", {
              screen: "FlowerDetail",
              params: { id: item.flower_id }
            })
          }
        >
          <Image
            source={{ uri: item.flowers.image_url }}
            style={{ width: 70, height: 70, borderRadius: 10, marginRight: 12 }}
          />
          <View>
            <Text style={{ color: COLORS.text, fontSize: 16, fontWeight: "700" }}>
              {item.flowers.name}
            </Text>
            <Text style={{ color: COLORS.muted }}>Klik untuk lihat detail</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}
