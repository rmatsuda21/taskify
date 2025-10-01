// import { useDrag } from "react-dnd";
// import { useRef } from "react";

// import { ItemTypes } from "../consts/ItemTypes";
import type { TaskType } from "../types/TaskType";
import { useTodoContext } from "../context/TodoContext";

import styles from "../styles/Task.module.css";

type Props = {
  task: TaskType;
};

export const Task = ({ task }: Props) => {
  const { actions } = useTodoContext();

  // const isDragging = useRef<boolean>(false);
  // const isMouseDown = useRef<boolean>(false);
  //   const [{ isDragging }, drag] = useDrag(
  //     () => ({
  //       type: ItemTypes.TASK,
  //       item: { id: task.id, status: task.status },
  //       collect: (monitor) => ({
  //         isDragging: !!monitor.isDragging(),
  //       }),
  //     }),
  //     [task]
  //   );

  //   drag(ref);
  return (
    <div tabIndex={0} className={styles.wrapper}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => actions.toggleComplete(task.id)}
      />
      <button tabIndex={-1} onClick={() => actions.removeTask(task.id)}>
        Remove
      </button>
      <div className={styles.controls}>
        <button tabIndex={-1} onClick={() => actions.moveTaskUp(task.id)}>
          ↑
        </button>
        <button tabIndex={-1} onClick={() => actions.moveTaskDown(task.id)}>
          ↓
        </button>
      </div>

      <p>{task.title}</p>
    </div>
  );
};
