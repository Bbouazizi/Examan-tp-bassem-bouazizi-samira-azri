export type TaskKind = 'devoir' | 'examen';
export type TaskStatus = 'todo' | 'done';

export type Task = {
  id: number;
  title: string;
  subject: string;
  kind: TaskKind;
  status: TaskStatus;
  created_at: number;
};

export type NewTask = Pick<Task, 'title' | 'subject' | 'kind' | 'status'>;

export interface TaskRepository {
  all(): Promise<Task[]>;
  add(task: NewTask): Promise<void>;
  setStatus(id: number, status: TaskStatus): Promise<void>;
  remove(id: number): Promise<void>;
}
