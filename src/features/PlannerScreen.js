import React, { useEffect } from 'react';
import { View, Text, FlatList, Switch, StyleSheet, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { selectUpcomingSessions, toggleReminder } from '../app/studySlice'; 
import useNotifications from '../hooks/useNotifications';

export default function PlannerScreen() {
  const dispatch = useDispatch();
  const sessions = useSelector(selectUpcomingSessions);

  const { 
    registerForPushNotifications, 
    schedulePushNotification, 
    cancelNotification 
  } = useNotifications();

  useEffect(() => {
    registerForPushNotifications();
  }, []);

  const handleToggleReminder = async (session) => {
    dispatch(toggleReminder({ id: session.id }));

    if (!session.reminderOn) {
      Alert.alert(
        "📆 Reminder Set",
        `Thông báo đã được đặt cho môn ${session.course} vào ${new Date(session.date).toLocaleString()}`
      );
      await schedulePushNotification(
        session.id,
        `Study Time! 📚`,
        `Đã đến giờ học ${session.course} (${session.duration} phút).`,
        session.date
      );
    } else {
      Alert.alert("⏰ Reminder Cancelled", `Đã hủy thông báo cho môn ${session.course}.`);
      await cancelNotification(session.id);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.sessionCard}>
      <View style={styles.info}>
        <Text style={styles.course}>{item.course}</Text>
        <Text style={styles.date}>{new Date(item.date).toLocaleString()}</Text>
      </View>
      <Switch
        trackColor={{ false: '#ccc', true: '#ffd1a3' }}
        thumbColor={item.reminderOn ? '#ff6600' : '#f4f3f4'}
        value={item.reminderOn}
        onValueChange={() => handleToggleReminder(item)}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧠 Upcoming Study Planner</Text>

      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 50 }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>📭 Không có buổi học nào sắp tới.</Text>
            <Text style={styles.emptySubText}>Hãy tạo kế hoạch mới trong Dashboard!</Text>
          </View>
        }
      />
    </View>
  );
}

// 🌈 STYLES — tone cam (#ff6600)
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff7f0', // nền sáng nhẹ cam sữa
    paddingVertical: 10,
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#ff6600',
    textAlign: 'center',
    marginVertical: 15,
  },
  sessionCard: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 16, 
    backgroundColor: 'white', 
    borderRadius: 12, 
    marginHorizontal: 15,
    marginVertical: 6,
    shadowColor: '#ff6600',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 2,
  },
  info: {
    flex: 1,
    paddingRight: 10,
  },
  course: { 
    fontSize: 17, 
    fontWeight: '600',
    color: '#333',
  },
  date: { 
    fontSize: 14,
    color: '#777',
    marginTop: 3,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 100,
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ff6600',
    textAlign: 'center',
  },
  emptySubText: {
    fontSize: 14,
    color: '#888',
    marginTop: 6,
    textAlign: 'center',
  },
});
