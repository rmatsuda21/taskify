import { createContext, useContext, useEffect, useState } from "react";

import type { TaskType } from "../types/TaskType";
import { sortTasks, type SortOptions } from "../utils/sortTasks";

export type ListActions = {
  toggleComplete: (id: string) => void;
  addTask: (task: TaskType) => void;
  removeTask: (id: string) => void;
  moveTaskUp: (id: string) => void;
  moveTaskDown: (id: string) => void;
  updateOptions: (options: Partial<ListOptions>) => void;
};

type ListOptions = {
  sortBy: SortOptions;
  showCompleted: boolean;
};

type TodoContextType = {
  tasks: TaskType[];
  actions: ListActions;
  options: ListOptions;
};

const TodoContext = createContext<TodoContextType | undefined>(undefined);

const getInitialOptions = () => {
  const options = localStorage.getItem("options");
  const optionsObj = options
    ? JSON.parse(options)
    : { sortBy: "createdAt", showCompleted: true };
  return optionsObj;
};

const getInitialTasks = () => {
  const storedTasks = localStorage.getItem("tasks");
  const options = getInitialOptions();
  let sortedTasks = storedTasks ? JSON.parse(storedTasks) : [];
  sortedTasks = sortTasks(sortedTasks, options.sortBy);
  return sortedTasks;
};

export const TodoProvider = ({ children }: React.PropsWithChildren) => {
  const [tasks, setTasks] = useState<TaskType[]>(getInitialTasks);
  const [options, setOptions] = useState<ListOptions>(getInitialOptions);

  const toggleComplete = (id: string) => {
    setTasks((prevTasks) => {
      const updatedTasks = prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      );
      const sortedTasks = sortTasks(updatedTasks, options.sortBy);
      localStorage.setItem("tasks", JSON.stringify(sortedTasks));
      return sortedTasks;
    });
  };

  const addTask = (task: TaskType) => {
    setTasks((prevTasks) => {
      const updatedTasks = [task, ...prevTasks];
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return updatedTasks;
    });
  };

  const removeTask = (id: string) => {
    setTasks((prevTasks) => {
      const updatedTasks = prevTasks.filter((task) => task.id !== id);
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return updatedTasks;
    });
  };

  const moveTaskUp = (id: string) => {
    setTasks((prevTasks) => {
      const taskIndex = prevTasks.findIndex((task) => task.id === id);

      if (taskIndex === 0 || taskIndex === -1) return prevTasks;

      const updatedTasks = [...prevTasks];
      const temp = updatedTasks[taskIndex - 1];
      updatedTasks[taskIndex - 1] = updatedTasks[taskIndex];
      updatedTasks[taskIndex] = temp;
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return updatedTasks;
    });
  };

  const moveTaskDown = (id: string) => {
    setTasks((prevTasks) => {
      const taskIndex = prevTasks.findIndex((task) => task.id === id);

      if (taskIndex === prevTasks.length - 1 || taskIndex === -1)
        return prevTasks;

      const updatedTasks = [...prevTasks];
      const temp = updatedTasks[taskIndex + 1];
      updatedTasks[taskIndex + 1] = updatedTasks[taskIndex];
      updatedTasks[taskIndex] = temp;
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return updatedTasks;
    });
  };

  const updateOptions = (options: Partial<ListOptions>) => {
    setOptions((prevOptions) => {
      const updatedOptions = { ...prevOptions, ...options };
      localStorage.setItem("options", JSON.stringify(updatedOptions));
      return updatedOptions;
    });
  };

  useEffect(() => {
    const sortedTasks = sortTasks(tasks, options.sortBy);
    localStorage.setItem("tasks", JSON.stringify(sortedTasks));
    setTasks([...sortedTasks]);
  }, [options]);

  const actions: ListActions = {
    toggleComplete,
    addTask,
    removeTask,
    moveTaskUp,
    moveTaskDown,
    updateOptions,
  };

  const value: TodoContextType = {
    tasks,
    actions,
    options,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export const useTodoContext = () => {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error("useTodoContext must be used within a TodoProvider");
  }
  return context;
};
