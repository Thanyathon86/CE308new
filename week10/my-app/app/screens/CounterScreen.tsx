import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TextInput, TouchableOpacity, FlatList, SafeAreaView 
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store'; 
import { addTodo, toggleTodo, removeTodo, Todo } from '../redux/todoSlice';

const TodoScreen = () => {
  const [task, setTask] = useState('');
  const dispatch = useDispatch();
  const todos = useSelector((state: RootState) => state.todos.todos);

  const handleAddTodo = () => {
    if (task.trim().length === 0) return;
    
    const newTodo: Todo = {
      id: Math.random().toString(36).substring(2, 9),
      text: task,
      completed: false,
    };

    dispatch(addTodo(newTodo));
    setTask('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerText}>index</Text>

      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="เพิ่มงาน..."
          value={task}
          onChangeText={setTask}
        />
        <TouchableOpacity style={styles.blueButton} onPress={handleAddTodo}>
          <Text style={styles.buttonText}>เพิ่มงาน</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <TouchableOpacity 
              style={{ flex: 1 }} 
              onPress={() => dispatch(toggleTodo(item.id))}
            >
              <Text style={[
                styles.itemText, 
                item.completed && styles.completedText
              ]}>
                {item.text}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.deleteButton} 
              onPress={() => dispatch(removeTodo(item.id))}
            >
              <Text style={styles.buttonText}>ลบ</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      
      <View style={styles.footer}>
        <Text style={styles.countText}>จำนวนงานทั้งหมด: {todos.length} รายการ</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  headerText: { fontSize: 24, fontWeight: 'bold', padding: 15, backgroundColor: '#fff' },
  formContainer: { padding: 15 },
  input: {
    borderWidth: 1, borderColor: '#ccc', borderRadius: 4,
    padding: 10, marginBottom: 10, backgroundColor: '#fff'
  },
  blueButton: {
    backgroundColor: '#2196F3', padding: 12, borderRadius: 4, alignItems: 'center'
  },
  buttonText: { color: '#fff', fontWeight: '500' },
  itemRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 15, paddingVertical: 12, borderBottomWidth: 0.5, borderColor: '#ddd'
  },
  itemText: { fontSize: 16, color: '#333' },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#aaa',
  },
  deleteButton: {
    backgroundColor: '#2196F3', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 4
  },
  footer: { padding: 20, alignItems: 'center' },
  countText: { fontSize: 14, color: '#666' }
});

export default TodoScreen;