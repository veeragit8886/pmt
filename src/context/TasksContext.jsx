import React, { createContext, useContext, useState } from "react";
import { tasks as initialTasks } from "../lib/data";

const TasksContext = createContext();

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(initialTasks);

  const addTask = (task) => setTasks(prev => [...prev, task]);

  const updateTask = (taskId, changes) => {
  setTasks(tasks =>
    tasks.map(t => t.id === taskId ? { ...t, ...changes } : t)
  );
};

  return (
    <TasksContext.Provider value={{ tasks, addTask, updateTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  return useContext(TasksContext);
}


