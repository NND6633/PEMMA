import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
export default function SessionCard({ session, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.row}>
        <Text style={styles.course}>{session.course}</Text>
        <Text style={styles.status}>{session.completed ? '✔' : '⏳'}</Text>
      </View>
      <Text style={styles.details}>{session.duration} minutes on {new Date(session.date).toLocaleDateString()}</Text>
      <Text style={styles.notes}>{session.notes}</Text>
    </TouchableOpacity>
  );
}
// (Thêm styles)
const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 15, marginVertical: 8, marginHorizontal: 10, borderRadius: 10, elevation: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  course: { fontSize: 18, fontWeight: 'bold' },
  status: { fontSize: 18 },
  details: { color: '#555', marginVertical: 5 },
  notes: { color: '#888' }
});