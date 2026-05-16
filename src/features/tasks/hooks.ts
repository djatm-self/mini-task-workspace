import { useQuery } from '@tanstack/react-query';
import { getTaskDetail, getTaskList } from './api';
import type { TaskListParams } from './types';

export const taskQueryKeys = {
  all: ['tasks'] as const,
  lists: () => [...taskQueryKeys.all, 'list'] as const,
  list: (params: TaskListParams) => [...taskQueryKeys.lists(), params] as const,
  details: () => [...taskQueryKeys.all, 'detail'] as const,
  detail: (taskId: string) => [...taskQueryKeys.details(), taskId] as const,
};

// React Query hooks：页面只调用 hooks，不直接碰 axios 请求函数。
export function useTaskListQuery(params: TaskListParams) {
  return useQuery({
    queryKey: taskQueryKeys.list(params),
    queryFn: () => getTaskList(params),
  });
}

export function useTaskDetailQuery(taskId?: string) {
  return useQuery({
    queryKey: taskQueryKeys.detail(taskId ?? ''),
    queryFn: () => getTaskDetail(taskId!),
    enabled: Boolean(taskId),
  });
}
