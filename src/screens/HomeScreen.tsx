import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList as R } from '../navigation';


export default function HomeScreen({ navigation }: NativeStackScreenProps<R, 'Home'>) {
    const [query, setQuery] = useState('quick vegetarian pasta with tomatoes and cheese');
    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <View style={stylesHome.hero}>
                <Text style={stylesHome.heading}>Find recipes with AI</Text>
                <Text style={stylesHome.sub}>Describe what you want to eat. We’ll generate options for you.</Text>
                <TextInput
                    style={stylesHome.input}
                    value={query}
                    onChangeText={setQuery}
                    placeholder="e.g. high-protein chicken dinner under 30 min"
                    placeholderTextColor="#999"
                    multiline
                />
                <TouchableOpacity style={stylesHome.cta} onPress={() => navigation.navigate('Results', { query })}>
                    <Text style={stylesHome.ctaText}>Search Recipes</Text>
                </TouchableOpacity>
                <TouchableOpacity style={stylesHome.secondary} onPress={() => navigation.navigate('Favorites')}>
                    <Text style={stylesHome.secondaryText}>View Favorites</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}


const stylesHome = StyleSheet.create({
    hero: { flex: 1, paddingTop: 96, paddingHorizontal: 20 },
    heading: { fontSize: 28, fontWeight: '800', color: '#111' },
    sub: { marginTop: 8, color: '#555' },
    input: { marginTop: 20, backgroundColor: '#fff', borderRadius: 16, padding: 16, minHeight: 100, fontSize: 16, borderWidth: 1, borderColor: '#eee' },
    cta: { marginTop: 16, backgroundColor: '#111827', padding: 16, borderRadius: 14, alignItems: 'center' },
    ctaText: { color: '#fff', fontWeight: '700' },
    secondary: { marginTop: 12, padding: 14, alignItems: 'center' },
    secondaryText: { color: '#111827', fontWeight: '600' }
});