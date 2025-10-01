import { Task } from "./Task";
import { TaskInput } from "./TaskInput";
import { useTodoContext } from "../context/TodoContext";

import styles from "../styles/List.module.css";
import type { SortOptions } from "../utils/sortTasks";

export const List = () => {
  const { tasks, options, actions } = useTodoContext();

  return (
    <div className={styles.wrapper}>
      <label>
        <input
          type="checkbox"
          checked={options.showCompleted}
          onChange={() =>
            actions.updateOptions({ showCompleted: !options.showCompleted })
          }
        />
        Show Completed
      </label>
      <label>
        <select
          value={options.sortBy}
          onChange={(e) =>
            actions.updateOptions({ sortBy: e.target.value as SortOptions })
          }
        >
          <option value="createdAt">Created At</option>
          <option value="completed">Completed</option>
        </select>
      </label>
      <TaskInput />
      {tasks
        .filter((task) => options.showCompleted || !task.completed)
        .map((task) => (
          <Task key={task.id} task={task} />
        ))}
    </div>
  );
};
