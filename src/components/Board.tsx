// import { TouchBackend } from "react-dnd-touch-backend";
import { HTML5Backend } from "react-dnd-html5-backend";
import { DndProvider } from "react-dnd";

import { Column } from "./Column";

import styles from "../styles/Board.module.css";
import type { TaskType, TaskStatus } from "../types/TaskType";

type Props = {
  tasks: Record<TaskStatus, TaskType[]>;
  moveTask: ({
    id,
    fromColumn,
    toColumn,
  }: {
    id: string;
    fromColumn: TaskStatus;
    toColumn: TaskStatus;
  }) => void;
};

export const Board = ({ tasks, moveTask }: Props) => {
  return (
    <DndProvider backend={HTML5Backend}>
      <div className={styles.board}>
        {Object.entries(tasks).map(([status, tasks]) => (
          <Column
            key={status}
            columnKey={status as TaskStatus}
            tasks={tasks}
            moveTask={moveTask}
          />
        ))}
      </div>
    </DndProvider>
  );
};
