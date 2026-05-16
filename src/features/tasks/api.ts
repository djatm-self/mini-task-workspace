import { AxiosError, type AxiosAdapter, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';
import { request } from '../../api/request';
import type { Task, TaskDetailResponse, TaskListParams, TaskListResponse } from './types';

const mockTasks: Task[] = [
  {
    id: 'task-001',
    title: '整理任务模块目录职责',
    description: '梳理 features/tasks 下 api、hooks、types、components 的边界，形成团队可复用的示例。',
    status: 'in_progress',
    priority: 'high',
    owner: 'Lina',
    dueDate: '2026-05-12',
    tags: ['architecture', 'react-query'],
    createdAt: '2026-05-01T09:30:00Z',
    updatedAt: '2026-05-04T10:20:00Z',
  },
  {
    id: 'task-002',
    title: '实现 mock 登录流程',
    description: '通过 authStore 持久化 token 和 user，登录成功后进入任务工作台。',
    status: 'done',
    priority: 'medium',
    owner: 'Chen',
    dueDate: '2026-05-08',
    tags: ['zustand', 'auth'],
    createdAt: '2026-04-28T11:00:00Z',
    updatedAt: '2026-05-02T14:10:00Z',
  },
  {
    id: 'task-003',
    title: '给任务列表加入防抖搜索',
    description: '搜索框保持本地输入状态，防抖后的 keyword 再交给 useTaskListQuery。',
    status: 'todo',
    priority: 'high',
    owner: 'Ming',
    dueDate: '2026-05-15',
    tags: ['ahooks', 'debounce'],
    createdAt: '2026-05-03T08:00:00Z',
    updatedAt: '2026-05-03T08:00:00Z',
  },
  {
    id: 'task-004',
    title: '补齐设置页全局偏好示例',
    description: '展示 theme、sidebarCollapsed 这类客户端全局状态应放在 appStore，而不是页面组件里。',
    status: 'todo',
    priority: 'low',
    owner: 'Ava',
    dueDate: '2026-05-18',
    tags: ['store', 'settings'],
    createdAt: '2026-05-04T13:40:00Z',
    updatedAt: '2026-05-04T13:40:00Z',
  },
  {
    id: 'task-005',
    title: '为详情页接入服务端状态缓存',
    description: '详情页通过 taskId 组成 queryKey，让 TanStack Query 接管 loading、error、缓存和刷新。',
    status: 'in_progress',
    priority: 'medium',
    owner: 'Noah',
    dueDate: '2026-05-20',
    tags: ['router', 'query-key'],
    createdAt: '2026-05-02T15:00:00Z',
    updatedAt: '2026-05-05T07:50:00Z',
  },
];

const sleep = (ms = 450) => new Promise((resolve) => window.setTimeout(resolve, ms));

function mockResponse<T>(config: InternalAxiosRequestConfig, data: T): AxiosResponse<T> {
  return {
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
  };
}

function mockNotFound(config: InternalAxiosRequestConfig) {
  const response: AxiosResponse<{ message: string }> = {
    data: { message: '任务不存在或已被删除' },
    status: 404,
    statusText: 'Not Found',
    headers: {},
    config,
  };

  return new AxiosError('任务不存在或已被删除', 'ERR_NOT_FOUND', config, undefined, response);
}

// 任务模块 API：只写任务相关请求函数，内部调用统一 request，不写 React Query 或 UI。
export async function getTaskList(params: TaskListParams = {}) {
  const adapter: AxiosAdapter = async (config) => {
    await sleep();

    const keyword = params.keyword?.trim().toLowerCase();
    const list = mockTasks.filter((task) => {
      const matchedKeyword = keyword
        ? [task.title, task.description, task.owner, ...task.tags].some((item) => item.toLowerCase().includes(keyword))
        : true;
      const matchedStatus = params.status ? task.status === params.status : true;

      return matchedKeyword && matchedStatus;
    });

    return mockResponse<TaskListResponse>(config, { list, total: list.length });
  };

  const response = await request.get<TaskListResponse>('/tasks', { params, adapter });
  return response.data;
}

export async function getTaskDetail(taskId: string) {
  const adapter: AxiosAdapter = async (config) => {
    await sleep();

    const task = mockTasks.find((item) => item.id === taskId);

    if (!task) {
      throw mockNotFound(config);
    }

    return mockResponse<TaskDetailResponse>(config, task);
  };

  const response = await request.get<TaskDetailResponse>(`/tasks/${taskId}`, { adapter });
  return response.data;
}
