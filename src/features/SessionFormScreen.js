import React, { useState } from 'react';
import { View, Text, TextInput, Button, Switch, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useDispatch } from 'react-redux';
import { addSession, updateSession } from '../app/studySlice';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function SessionFormScreen({ navigation, route }) {
  const dispatch = useDispatch();
  const sessionToEdit = route.params?.session;
  const isEditMode = Boolean(sessionToEdit);

  const [course, setCourse] = useState(sessionToEdit?.course || '');
  const [duration, setDuration] = useState(sessionToEdit?.duration?.toString() || '0');
  const [date, setDate] = useState(sessionToEdit ? new Date(sessionToEdit.date) : new Date());
  const [notes, setNotes] = useState(sessionToEdit?.notes || '');
  const [completed, setCompleted] = useState(sessionToEdit?.completed || false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSave = () => {
    if (!course || parseInt(duration) <= 0) {
      alert('⚠️ Please fill in course and duration.');
      return;
    }

    const sessionData = {
      id: sessionToEdit?.id || `new_${Date.now()}`,
      course,
      duration: parseInt(duration),
      date: date.toISOString(),
      notes,
      completed,
    };

    if (isEditMode) dispatch(updateSession(sessionData));
    else dispatch(addSession(sessionData));

    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>{isEditMode ? 'Edit Study Session' : 'New Study Session'}</Text>

      <Text style={styles.label}>📘 Course Name</Text>
      <TextInput
        style={styles.input}
        value={course}
        onChangeText={setCourse}
        placeholder="e.g., React Native"
        placeholderTextColor="#999"
      />

      <Text style={styles.label}>⏱ Duration (minutes)</Text>
      <TextInput
        style={styles.input}
        value={duration}
        onChangeText={setDuration}
        keyboardType="numeric"
        placeholder="e.g., 45"
        placeholderTextColor="#999"
      />

      <Text style={styles.label}>📅 Date</Text>
      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={styles.dateText}>{date.toLocaleDateString()}</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setDate(selectedDate);
          }}
        />
      )}

      <Text style={styles.label}>📝 Notes</Text>
      <TextInput
        style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
        value={notes}
        onChangeText={setNotes}
        multiline
        placeholder="Write something about this session..."
        placeholderTextColor="#999"
      />

      <View style={styles.row}>
        <Text style={styles.label}>✅ Completed</Text>
        <Switch
          value={completed}
          onValueChange={setCompleted}
          trackColor={{ false: '#ccc', true: '#ffb84d' }}
          thumbColor={completed ? '#ff6600' : '#f4f3f4'}
        />
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>
          {isEditMode ? '💾 Update Session' : '➕ Save Session'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// 🌈 STYLES (tông cam)
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff7f0', // nền nhẹ màu cam sữa
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ff6600',
    textAlign: 'center',
    marginBottom: 20,
  },
  label: {
    fontWeight: '600',
    color: '#444',
    marginTop: 10,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ffcc99',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    fontSize: 16,
  },
  dateButton: {
    backgroundColor: '#ffe0cc',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  dateText: {
    color: '#ff6600',
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15,
  },
  saveButton: {
    backgroundColor: '#ff6600',
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 17,
  },
});
