import type { TaskType } from "../types/TaskType";

export type SortOptions = "createdAt" | "completed" 

export const sortTasks = (tasks: TaskType[], sortBy: SortOptions) => {
  switch (sortBy) {
    case "createdAt":
      return sortByCreatedAt(tasks);
    case "completed":
      return sortByCompleted(tasks);
    default:
      return tasks;
  }
};

export const sortByCreatedAt = (tasks: TaskType[]) => {
  return tasks.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
};

export const sortByCompleted = (tasks: TaskType[]) => {
  return tasks.sort((a, b) => {
    if (a.completed && !b.completed) return -1;
    if (!a.completed && b.completed) return 1;
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  });
};
