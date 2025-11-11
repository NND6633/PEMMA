import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
export default function AiSuggestionCard({ recommendation }) {
  if (!recommendation) return null;
  
  return (
    <View style={styles.card}>
      <Text style={styles.title}>🤖 AI Suggestion</Text>
      <Text>You haven't studied <Text style={styles.course}>{recommendation.course}</Text> in a while. Try a 30 min review session!</Text>
    </View>
  );
}
// (Thêm styles)
const styles = StyleSheet.create({
  card: { backgroundColor: '#e6f7ff', padding: 15, margin: 10, borderRadius: 10, borderWidth: 1, borderColor: '#b3e0ff' },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 5, color: '#0056b3' },
  course: { fontWeight: 'bold' }
});