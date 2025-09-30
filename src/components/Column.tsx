import { useDrop } from "react-dnd";
import { useRef } from "react";

import { ItemTypes } from "../consts/ItemTypes";
import type { TaskStatus, TaskType } from "../types/TaskType";
import { Task } from "./Task";

import styles from "../styles/Column.module.css";

interface ColumnProps {
  columnKey: TaskStatus;
  tasks: TaskType[];
  moveTask: ({
    id,
    fromColumn,
    toColumn,
  }: {
    id: string;
    fromColumn: TaskStatus;
    toColumn: TaskStatus;
  }) => void;
}

export const Column = ({ columnKey, tasks, moveTask }: ColumnProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [{ isOver, canDrop }, drop] = useDrop<
    TaskType,
    void,
    { isOver: boolean; canDrop: boolean }
  >(
    () => ({
      accept: ItemTypes.TASK,
      drop: (item) => {
        console.log("drop", columnKey, item);
        moveTask({ id: item.id, fromColumn: item.status, toColumn: columnKey });
      },
      collect: (monitor) => ({
        isOver: !!monitor.isOver(),
        canDrop: !!monitor.canDrop(),
      }),
    }),
    [tasks]
  );

  drop(ref);

  const isActive = isOver && canDrop;

  return (
    <div
      ref={ref}
      className={styles.column}
      style={{
        backgroundColor: isActive ? "lightgreen" : undefined,
      }}
    >
      <h1>{columnKey}</h1>
      {tasks.map((task) => (
        <Task key={task.id} {...task} />
      ))}
    </div>
  );
};
