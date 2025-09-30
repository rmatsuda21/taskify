export type TaskType = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type TaskStatus = "todo" | "in-progress" | "done";