import { useState } from "react";

import Header from "./components/Header";
import Stats from "./components/Stats";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [tasks, setTasks] = useState([]);

  // Add new task
  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false
    };

    setTasks([...tasks, newTask]);
  };

  // Complete task
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Edit task
  const editTask = (id) => {
    const task = tasks.find((task) => task.id === id);

    const updatedTitle = prompt("Edit your task:", task.title);

    if (updatedTitle && updatedTitle.trim() !== "") {
      setTasks(
        tasks.map((task) =>
          task.id === id
            ? { ...task, title: updatedTitle.trim() }
            : task
        )
      );
    }
  };

  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        <div className="page-heading">
          <p className="subtitle">YOUR PRODUCTIVITY SPACE</p>
          <h1>My Tasks</h1>
          <p>Organize your day, one task at a time.</p>
        </div>

        <Stats tasks={tasks} />

        <div className="task-section">
          <h2>My To-Do List</h2>

          <TodoForm addTask={addTask} />

          <TodoList
            tasks={tasks}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        </div>
      </main>
    </div>
  );
}

export default App;