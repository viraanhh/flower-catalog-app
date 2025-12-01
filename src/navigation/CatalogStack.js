// src/navigation/CatalogStack.js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CatalogScreen from '../screens/CatalogScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import FlowerDetailScreen from '../screens/FlowerDetailScreen';
import { COLORS } from '../theme';

const Stack = createNativeStackNavigator();

export default function CatalogStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.accent },
        headerTintColor: '#fff',
        contentStyle: { backgroundColor: COLORS.background }
      }}
    >
      <Stack.Screen name="CatalogMain" component={CatalogScreen} options={{ title: 'Catalog' }} />
      <Stack.Screen name="Categories" component={CategoriesScreen} options={{ title: 'Categories' }} />
      <Stack.Screen name="FlowerDetail" component={FlowerDetailScreen} options={{ title: 'Detail' }} />
    </Stack.Navigator>
  );
}
