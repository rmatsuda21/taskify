import { useState } from "react";

import { Board } from "./Board";

import styles from "../styles/Home.module.css";
import type { TaskStatus, TaskType } from "../types/TaskType";

const initialTasks: Record<TaskStatus, TaskType[]> = {
  todo: Array.from({ length: 6 }, (_, i) => ({
    id: `1-${i}`,
    title: `Todo Task ${i}`,
    description: `Description ${i}`,
    status: "todo",
    createdAt: new Date(),
    updatedAt: new Date(),
  })),
  "in-progress": Array.from({ length: 3 }, (_, i) => ({
    id: `2-${i}`,
    title: `In Progress Task ${i}`,
    description: `Description ${i}`,
    status: "in-progress",
    createdAt: new Date(),
    updatedAt: new Date(),
  })),
  done: Array.from({ length: 1 }, (_, i) => ({
    id: `3-${i}`,
    title: `Done Task ${i}`,
    description: `Description ${i}`,
    status: "done",
    createdAt: new Date(),
    updatedAt: new Date(),
  })),
};

function App() {
  const [tasks, setTasks] =
    useState<Record<TaskStatus, TaskType[]>>(initialTasks);

  const moveTask = ({
    id,
    fromColumn,
    toColumn,
  }: {
    id: string;
    fromColumn: TaskStatus;
    toColumn: TaskStatus;
  }) => {
    console.log("moveTask", id, fromColumn, toColumn);
    if (fromColumn === toColumn) return;

    setTasks((prevTasks) => {
      const sourceTasks = prevTasks[fromColumn];
      const destinationTasks = prevTasks[toColumn];

      const task = sourceTasks.find((task) => task.id === id);
      if (!task) return prevTasks;

      task.status = toColumn;

      const newSourceTasks = sourceTasks.filter((task) => task.id !== id);
      const newDestinationTasks = [task, ...destinationTasks];

      console.log({
        ...prevTasks,
        [fromColumn]: newSourceTasks,
        [toColumn]: newDestinationTasks,
      });

      return {
        ...prevTasks,
        [fromColumn]: newSourceTasks,
        [toColumn]: newDestinationTasks,
      };
    });
  };

  return (
    <div className={styles.wrapper}>
      <h1>Taskify</h1>

      <Board tasks={tasks} moveTask={moveTask} />
    </div>
  );
}

export default App;
