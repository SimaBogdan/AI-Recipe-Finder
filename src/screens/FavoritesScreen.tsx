import React from 'react';
import { View as VF, FlatList as FL, StyleSheet as ST, Text as TXT } from 'react-native';
import { useFavorites as useFav } from '../store/favorites';
import RecipeCard from '../components/RecipeCard';
import type { NativeStackScreenProps as NSP3 } from '@react-navigation/native-stack';
import type { RootStackParamList as RL3 } from '../navigation';


export default function FavoritesScreen({ navigation }: NSP3<RL3, 'Favorites'>) {
    const { favorites } = useFav();
    const favArr = Object.values(favorites);
    if (favArr.length === 0) {
        return (
            <VF style={stylesFav.center}>
                <TXT style={{ color: '#666' }}>No favorites yet.</TXT>
            </VF>
        );
    }
    return (
        <VF style={{ flex: 1 }}>
            <FL
                contentContainerStyle={{ padding: 16 }}
                data={favArr}
                keyExtractor={(r) => r.id}
                renderItem={({ item }) => (
                    <RecipeCard recipe={item} onPress={() => navigation.navigate('RecipeDetail', { recipe: item })} />
                )}
            />
        </VF>
    );
}


const stylesFav = ST.create({ center: { flex: 1, alignItems: 'center', justifyContent: 'center' } });