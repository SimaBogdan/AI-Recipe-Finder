import React from 'react';
import { View as V2, Text as T2, StyleSheet as S2, ScrollView, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps as NSP2 } from '@react-navigation/native-stack';
import type { RootStackParamList as RL2 } from '../navigation';
import { useFavorites } from '../store/favorites';


export default function RecipeDetailScreen({ route }: NSP2<RL2, 'RecipeDetail'>) {
    const { recipe } = route.params;
    const { favorites, add, remove } = useFavorites();
    const isFav = !!favorites[recipe.id];
    return (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16 }}>
            <T2 style={stylesDet.title}>{recipe.title}</T2>
            <T2 style={stylesDet.meta}>
                {recipe.readyInMinutes ? `${recipe.readyInMinutes} min` : ''}
                {recipe.servings ? (recipe.readyInMinutes ? ' • ' : '') + `${recipe.servings} servings` : ''}
            </T2>
            <TouchableOpacity
                style={[stylesDet.favBtn, isFav ? stylesDet.favOn : stylesDet.favOff]}
                onPress={() => (isFav ? remove(recipe.id) : add(recipe))}
            >
                <T2 style={[stylesDet.favText, isFav ? stylesDet.favTextOn : stylesDet.favTextOff]}>
                    {isFav ? 'Remove from Favorites' : 'Add to Favorites'}
                </T2>
            </TouchableOpacity>
            <T2 style={stylesDet.section}>Ingredients</T2>
            {recipe.ingredients.map((ing, idx) => (
                <T2 key={idx} style={stylesDet.li}>• {ing.quantity} {ing.name}</T2>
            ))}
            <T2 style={stylesDet.section}>Instructions</T2>
            {recipe.instructions.map((step, idx) => (
                <T2 key={idx} style={stylesDet.step}>{idx + 1}. {step}</T2>
            ))}
        </ScrollView>
    );
}


const stylesDet = S2.create({
    title: { fontSize: 24, fontWeight: '800', color: '#111' },
    meta: { marginTop: 6, color: '#666' },
    section: { marginTop: 20, marginBottom: 8, fontSize: 18, fontWeight: '700', color: '#111' },
    li: { color: '#333', marginBottom: 6 },
    step: { color: '#333', marginBottom: 10, lineHeight: 20 },
    favBtn: { marginTop: 14, alignSelf: 'flex-start', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 14 },
    favOn: { backgroundColor: '#111827' },
    favOff: { backgroundColor: '#E5E7EB' },
    favText: { fontWeight: '700' },
    favTextOn: { color: '#fff' },
    favTextOff: { color: '#111827' }
});