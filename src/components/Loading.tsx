import React from 'react';
import { ActivityIndicator, View, StyleSheet, Text } from 'react-native';

export function Loading({ label = 'Loading...' }: { label?: string }) {
  return (
    <View style={styles.wrap}>
      <ActivityIndicator size="large" />
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 24, alignItems: 'center' },
  text: { marginTop: 12, color: '#666' }
});
