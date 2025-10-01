import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

import { useTodoContext } from "../context/TodoContext";

import styles from "../styles/TaskInput.module.css";

export const TaskInput = () => {
  const [task, setTask] = useState<string>("");
  const { actions } = useTodoContext();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTask(e.target.value);
  };

  const handleSubmit: React.FormEventHandler<HTMLInputElement> = (e) => {
    e.preventDefault();
    actions.addTask({
      id: uuidv4(),
      title: task,
      description: "",
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setTask("");
  };

  // Submit on enter
  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  return (
    <input
      className={styles.wrapper}
      type="text"
      placeholder="Add a task"
      onChange={handleChange}
      value={task}
      onKeyDown={handleKeyDown}
    />
  );
};
