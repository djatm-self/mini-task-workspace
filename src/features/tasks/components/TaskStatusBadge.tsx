import type { TaskStatus } from '../types';

const statusMap: Record<TaskStatus, { label: string; className: string }> = {
  todo: { label: '待开始', className: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-100' },
  in_progress: { label: '进行中', className: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-400/15 dark:text-cyan-100' },
  done: { label: '已完成', className: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-100' },
};

// 任务状态展示组件：只根据 status 渲染视觉标签。
export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  const item = statusMap[status];

  return <span className={`rounded-full px-3 py-1 text-xs font-black ${item.className}`}>{item.label}</span>;
}
