import { useCallback, useEffect, useState } from 'react';
import type { NewTask, Task, TaskKind, TaskStatus } from './taskRepository';
import { useTaskRepository } from './useTaskRepository';

export type { NewTask, Task, TaskKind, TaskStatus };

export function useTasks() {
  const repo = useTaskRepository();
  const [tasks, setTasks] = useState<Task[]>([]);

  const reload = useCallback(async () => {
    setTasks(await repo.all());
  }, [repo]);

  useEffect(() => {
    let active = true;
    repo.all().then((rows) => {
      if (active) setTasks(rows);
    });
    return () => {
      active = false;
    };
  }, [repo]);

  async function add(task: NewTask) {
    await repo.add(task);
    await reload();
  }

  async function toggle(task: Task) {
    await repo.setStatus(task.id, task.status === 'done' ? 'todo' : 'done');
    await reload();
  }

  async function remove(id: number) {
    await repo.remove(id);
    await reload();
  }

  return { tasks, add, toggle, remove };
}
