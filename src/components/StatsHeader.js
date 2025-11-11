import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
export default function StatsHeader({ stats }) {
  return (
    <View style={styles.header}>
      <StatBox title="Total Hours (Week)" value={stats.totalStudyHoursThisWeek} />
      <StatBox title="Most Active" value={stats.mostActiveCourse} />
      <StatBox title="Completion" value={`${stats.completionPercentage}%`} />
    </View>
  );
}
const StatBox = ({ title, value }) => (
  <View style={styles.statBox}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statTitle}>{title}</Text>
  </View>
);
// (Thêm styles)
const styles = StyleSheet.create({
    header: { flexDirection: "row", justifyContent: "space-around", backgroundColor: "white", paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: "#eee", marginBottom: 10 },
    statBox: { alignItems: "center", flex: 1 },
    statValue: { fontSize: 18, fontWeight: "bold" },
    statTitle: { fontSize: 12, color: "#888", marginTop: 4, textAlign: 'center' }
});