import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import type { Recipe as RecipeT } from '../types';


export default function RecipeCard({ recipe, onPress }: { recipe: RecipeT; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      {recipe.image ? (
        <Image source={{ uri: recipe.image }} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={[styles.image, styles.placeholder]} />
      )}
      <View style={styles.meta}>
        <Text style={styles.title} numberOfLines={2}>{recipe.title}</Text>
        <Text style={styles.sub}>
          {recipe.readyInMinutes ? `${recipe.readyInMinutes} min` : '·'}
          {recipe.servings ? ` • ${recipe.servings} servings` : ''}
        </Text>
      </View>
    </TouchableOpacity>
  );
}


const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden', marginBottom: 12, elevation: 2 },
  image: { width: '100%', height: 160 },
  placeholder: { backgroundColor: '#ECECEC' },
  meta: { padding: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#111' },
  sub: { marginTop: 6, color: '#666' }
});