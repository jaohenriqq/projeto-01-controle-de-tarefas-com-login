import React from 'react';
import { FlatList, Text, StyleSheet } from 'react-native';
import TodoItem from './ToDoItem' 

export default function TodoList({ tasks, onDeleteTask }) {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TodoItem item={item} onDelete={onDeleteTask} />
      )}
      ListEmptyComponent={
        <Text style={styles.emptyText}>Nenhuma tarefa adicionada.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#888',
  },
});

