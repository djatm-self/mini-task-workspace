export type TaskStatus = 'todo' | 'in_progress' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high';

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  owner: string;
  dueDate: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
};

export type TaskListParams = {
  keyword?: string;
  status?: TaskStatus;
};

export type TaskListResponse = {
  list: Task[];
  total: number;
};

export type TaskDetailResponse = Task;
