import { useState } from "react";
import "./TodoList.css";
import { ToDoForm } from "./TodoForm";
import { TodoDate } from "./todoDate";
import { Lists } from "./list";

export const ToDoList = () => {
  const [tasks, setTasks] = useState([]);

  // Add task
  const handleFormSubmit = (inputText) => {
    if (!inputText) return;

    const newTask = {
      text: inputText,
      completed: false,
    };

    // prevent duplicate tasks
    if (tasks.some(task => task.text === inputText)) return;

    setTasks(prev => [...prev, newTask]);
  };

  // Delete task
  const handleDeleteTask = (taskToDelete) => {
    setTasks(tasks.filter(task => task.text !== taskToDelete.text));
  };

  // Clear all
  const handleClearAll = () => {
    setTasks([]);
  };

  // Check / uncheck task
  const handleCheck = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  return (
    <section className="todo-container">
      <h1><u>To Do List</u></h1>

      <TodoDate />
      <ToDoForm onAddTodo={handleFormSubmit} />

      <section className="task-list">
        <ul>
          {tasks.map((curTask, index) => (
            <Lists
                 key={index}
                 index={index}
                 data={curTask}
                 handleDeleteTask={handleDeleteTask}
                 handleCheck={handleCheck}
/>

          ))}
        </ul>
      </section>

      <button className="clear-all" onClick={handleClearAll}>
        Clear All
      </button>
    </section>
  );
};
