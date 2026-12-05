import type { SQLiteDatabase } from 'expo-sqlite';
import type { Task, TaskRepository } from '@/features/tasks/taskRepository';

export const taskRepo = (db: SQLiteDatabase): TaskRepository => ({
  all: () => db.getAllAsync<Task>('SELECT * FROM tasks ORDER BY created_at DESC'),
  add: async (t) => {
    await db.runAsync(
      'INSERT INTO tasks (title, subject, kind, status, created_at) VALUES (?, ?, ?, ?, ?)',
      t.title,
      t.subject,
      t.kind,
      t.status,
      Date.now(),
    );
  },
  setStatus: async (id, status) => {
    await db.runAsync('UPDATE tasks SET status = ? WHERE id = ?', status, id);
  },
  remove: async (id) => {
    await db.runAsync('DELETE FROM tasks WHERE id = ?', id);
  },
});
