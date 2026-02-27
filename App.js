import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import TodoInput from './components/ToDoInput'
import TodoList from './components/ToDoList'
import Login from './components/Login';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function addTask(taskText) {
    if (taskText.trim() === '') return;

    const newTask = {
      id: Date.now().toString(),
      title: taskText,
    };

    setTasks([...tasks, newTask]);
  }


  function deleteTask(id) {
    const filteredTasks = tasks.filter(task => task.id !== id);
    setTasks(filteredTasks);
  }

  if (!isLoggedIn) {
    return <Login setIsLoggedIn={setIsLoggedIn} />;
  }

  return (
    <View style={styles.container}>
      <TodoInput onAddTask={addTask} />
      <TodoList tasks={tasks} onDeleteTask={deleteTask} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: '#f2f2f2',
  },
});



