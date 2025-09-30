import { useDrag } from "react-dnd";
import { useRef } from "react";

import { ItemTypes } from "../consts/ItemTypes";
import type { TaskType } from "../types/TaskType";

import styles from "../styles/Task.module.css";

export const Task = ({ id, status, title, description }: TaskType) => {
  const ref = useRef<HTMLDivElement>(null);
  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: ItemTypes.TASK,
      item: { id, status },
      collect: (monitor) => ({
        isDragging: !!monitor.isDragging(),
      }),
    }),
    [id, status]
  );

  drag(ref);
  return (
    <div
      ref={ref}
      className={styles.wrapper}
      style={{
        opacity: isDragging ? 0.5 : 1,
        backgroundColor: isDragging ? "red" : undefined,
        color: "black",
      }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};
