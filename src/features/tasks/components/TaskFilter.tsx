import type { TaskStatus } from '../types';

type TaskFilterProps = {
  keyword: string;
  status: TaskStatus | 'all';
  onKeywordChange: (keyword: string) => void;
  onStatusChange: (status: TaskStatus | 'all') => void;
};

// 任务筛选组件：负责输入与筛选 UI，真正请求由页面 + query hook 管理。
export function TaskFilter({ keyword, status, onKeywordChange, onStatusChange }: TaskFilterProps) {
  return (
    <div className="grid gap-3 rounded-[2rem] border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/75 md:grid-cols-[1fr_220px]">
      <label className="block">
        <span className="mb-2 block text-xs font-black uppercase tracking-[0.24em] text-slate-400">Keyword</span>
        <input
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-teal-300"
          placeholder="搜索标题、描述、负责人或标签"
          value={keyword}
          onChange={(event) => onKeywordChange(event.target.value)}
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-xs font-black uppercase tracking-[0.24em] text-slate-400">Status</span>
        <select
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-teal-300"
          value={status}
          onChange={(event) => onStatusChange(event.target.value as TaskStatus | 'all')}
        >
          <option value="all">全部任务</option>
          <option value="todo">待开始</option>
          <option value="in_progress">进行中</option>
          <option value="done">已完成</option>
        </select>
      </label>
    </div>
  );
}
