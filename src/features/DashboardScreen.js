import React, { useEffect } from 'react';
import { View, FlatList, ActivityIndicator, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { loadSessions, selectAllSessions, selectDashboardStats, selectAiRecommendation } from '../app/studySlice';
import StatsHeader from '../components/StatsHeader';
import SessionCard from '../components/SessionCard';
import AiSuggestionCard from '../components/AiSuggestionCard';

export default function DashboardScreen({ navigation }) {
  const dispatch = useDispatch();

  const status = useSelector((state) => state.study.status);
  const error = useSelector((state) => state.study.error);
  const sessions = useSelector(selectAllSessions);
  const stats = useSelector(selectDashboardStats);
  const recommendation = useSelector(selectAiRecommendation);

  useEffect(() => {
    dispatch(loadSessions());
  }, [dispatch]);

  const renderContent = () => {
    if (status === 'loading') {
      return (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#ff6600" />
          <Text style={{ color: '#ff6600', marginTop: 10 }}>Loading sessions...</Text>
        </View>
      );
    }

    if (status === 'failed') {
      return (
        <View style={styles.center}>
          <Text style={{ color: 'red', fontSize: 16 }}>❌ Error: {error}</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SessionCard
            session={item}
            onPress={() => navigation.navigate('SessionForm', { session: item })}
          />
        )}
        ListHeaderComponent={
          <>
            <StatsHeader stats={stats} />
            <AiSuggestionCard recommendation={recommendation} />
            <Text style={styles.sectionTitle}>🧠 Study Sessions</Text>
          </>
        }
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={{ color: '#999', fontSize: 16 }}>No sessions yet. Tap + to add one!</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    );
  };

  return (
    <View style={styles.container}>
      {renderContent()}

      {/* Floating '+' Button */}
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('SessionForm')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

// 🌈 STYLES — chủ đạo cam (#ff6600)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff7f0', // nền sáng nhẹ màu cam sữa
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ff6600',
    marginTop: 20,
    marginLeft: 15,
    marginBottom: 10,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 25,
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: '#ff6600',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ff6600',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 8,
  },
  fabText: {
    color: 'white',
    fontSize: 36,
    fontWeight: 'bold',
    marginTop: -2,
  },
});
