import type { Task } from '../types';
import { TaskStatusBadge } from './TaskStatusBadge';

type TaskCardProps = {
  task: Task;
  viewMode: 'card' | 'list';
  onClick: (taskId: string) => void;
};

const priorityClass = {
  low: 'bg-lime-100 text-lime-800 dark:bg-lime-300/15 dark:text-lime-100',
  medium: 'bg-amber-100 text-amber-800 dark:bg-amber-300/15 dark:text-amber-100',
  high: 'bg-orange-100 text-orange-800 dark:bg-orange-300/15 dark:text-orange-100',
};

// 任务卡片展示组件：只接收 props 渲染，不直接请求接口或读全局状态。
export function TaskCard({ task, viewMode, onClick }: TaskCardProps) {
  return (
    <button
      className={`group w-full text-left transition duration-200 hover:-translate-y-1 hover:shadow-card ${
        viewMode === 'list'
          ? 'rounded-[1.5rem] border border-slate-200 bg-white/85 p-5 dark:border-slate-700 dark:bg-slate-900/80'
          : 'rounded-[2rem] border border-slate-200 bg-white/85 p-6 dark:border-slate-700 dark:bg-slate-900/80'
      }`}
      onClick={() => onClick(task.id)}
    >
      <div className="flex flex-wrap items-center gap-2">
        <TaskStatusBadge status={task.status} />
        <span className={`rounded-full px-3 py-1 text-xs font-black ${priorityClass[task.priority]}`}>{task.priority}</span>
      </div>
      <div className={viewMode === 'list' ? 'mt-3 flex flex-col gap-3 md:flex-row md:items-start md:justify-between' : 'mt-5'}>
        <div>
          <h3 className="font-display text-xl font-black tracking-tight text-slate-950 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-200">
            {task.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{task.description}</p>
        </div>
        <div className="mt-4 shrink-0 text-sm text-slate-500 dark:text-slate-400 md:mt-0">
          <p>负责人：{task.owner}</p>
          <p>截止：{task.dueDate}</p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {task.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
            #{tag}
          </span>
        ))}
      </div>
    </button>
  );
}
