import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState('');

  const addTask = () => {
    if (!taskText.trim()) {
      Alert.alert('Error', 'Please enter a task!');
      return;
    }
    const newTask = { id: Date.now().toString(), text: taskText, done: false };
    setTasks([...tasks, newTask]);
    setTaskText('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, done: !task.done } : task));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <View style={styles.container}>
      {/* Input row */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter new task"
          value={taskText}
          onChangeText={setTaskText}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* Task List */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <TouchableOpacity onPress={() => toggleTask(item.id)} style={{ flexDirection: 'row', flex: 1 }}>
              <Text style={styles.checkbox}>{item.done ? '[x]' : '[ ]'}</Text>
              <Text style={[styles.taskText, item.done && styles.taskTextDone]}>{item.text}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.deleteButton}>X</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#ffd580' },
  inputRow: { flexDirection: 'row', marginBottom: 10 },
  input: { flex: 1, borderColor: '#ccc', borderWidth: 1, padding: 8, borderRadius: 5 , backgroundColor: '#f9f9f9'},
  addButton: { marginLeft: 5, backgroundColor: '#00008B', paddingHorizontal: 15, justifyContent: 'center', borderRadius: 5 },
  addButtonText: { color: 'white', fontWeight: 'bold' },
  taskItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  checkbox: { marginRight: 10, fontSize: 18 },
  taskText: { fontSize: 16 },
  taskTextDone: { textDecorationLine: 'line-through', color: '#888' },
  deleteButton: { marginLeft: 10, fontSize: 18 }
});