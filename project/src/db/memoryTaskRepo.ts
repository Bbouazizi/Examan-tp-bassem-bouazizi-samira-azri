import type { Task, TaskRepository } from '@/features/tasks/taskRepository';

const tasks: Task[] = [];
let nextId = 1;

export const memoryTaskRepo = (): TaskRepository => ({
  all: async () => [...tasks].sort((a, b) => b.created_at - a.created_at),
  add: async (t) => {
    tasks.push({ ...t, id: nextId++, created_at: Date.now() });
  },
  setStatus: async (id, status) => {
    const task = tasks.find((t) => t.id === id);
    if (task) task.status = status;
  },
  remove: async (id) => {
    const index = tasks.findIndex((t) => t.id === id);
    if (index >= 0) tasks.splice(index, 1);
  },
});
