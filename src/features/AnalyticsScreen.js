import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useSelector } from 'react-redux';
import { selectAnalyticsData } from '../app/studySlice';
import { BarChart, ProgressChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

export default function AnalyticsScreen() {
  const { minutesPerDay, courseProgress } = useSelector(selectAnalyticsData);

  const barChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{ data: minutesPerDay }],
  };

  // Chuẩn bị data cho ProgressChart
  const progressData = {
    labels: Object.keys(courseProgress),
    data: Object.values(courseProgress).map(c => c.total > 0 ? c.completed / c.total : 0),
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minutes Studied This Week</Text>
      <BarChart
        data={barChartData}
        width={screenWidth - 20}
        height={220}
        chartConfig={chartConfig}
        style={styles.chart}
      />
      
      <Text style={styles.title}>Completion Progress by Course</Text>
      <ProgressChart
        data={progressData}
        width={screenWidth - 20}
        height={220}
        strokeWidth={16}
        radius={32}
        chartConfig={chartConfig}
        style={styles.chart}
      />
    </View>
  );
}

const chartConfig = {
  backgroundColor: '#e26a00',
  backgroundGradientFrom: '#fb8c00',
  backgroundGradientTo: '#ffa726',
  color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', backgroundColor: '#f5f5f5' },
  title: { fontSize: 18, fontWeight: 'bold', marginTop: 20 },
  chart: { marginVertical: 10, borderRadius: 16 }
});