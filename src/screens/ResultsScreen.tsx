import React, { useEffect, useState } from 'react';
import { View as ViewR, FlatList, StyleSheet as StyleR } from 'react-native';
import type { NativeStackScreenProps as NSSP } from '@react-navigation/native-stack';
import type { RootStackParamList as RL } from '../navigation';
import RecipeCard from '../components/RecipeCard';
import { Loading } from '../components/Loading';
import { EmptyState } from '../components/EmptyState';
import { fetchRecipesFromAI } from '../services/ai';
import { AIResponseSchema } from '../utils/validate';
import type { Recipe as RType } from '../types';


export default function ResultsScreen({ route, navigation }: NSSP<RL, 'Results'>) {
    const { query } = route.params;
    const [recipes, setRecipes] = useState<RType[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        (async () => {
            try {
                const data = await fetchRecipesFromAI(query);
                const parsed = AIResponseSchema.parse(data);
                setRecipes(parsed.recipes);
            } catch (e: any) {
                setError(e?.message || 'Failed to fetch recipes');
            }
        })();
    }, [query]);
    if (error) return <ViewR style={styleRes.container}><EmptyState title="Something went wrong" subtitle={error} /></ViewR>;
    if (!recipes) return <ViewR style={styleRes.container}><Loading label="Generating tasty ideas..." /></ViewR>;
    if (recipes.length === 0) return <ViewR style={styleRes.container}><EmptyState title="No recipes found" subtitle="Try changing your description." /></ViewR>;
    return (
        <ViewR style={styleRes.container}>
            <FlatList
                contentContainerStyle={{ padding: 16 }}
                data={recipes}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <RecipeCard recipe={item} onPress={() => navigation.navigate('RecipeDetail', { recipe: item })} />
                )}
            />
        </ViewR>
    );
}


const styleRes = StyleR.create({ container: { flex: 1 } });