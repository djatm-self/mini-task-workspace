import { useDebounce, useLocalStorageState, useThrottleFn } from 'ahooks';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ErrorState } from '../../components/ErrorState';
import { Loading } from '../../components/Loading';
import { TaskCard } from '../../features/tasks/components/TaskCard';
import { TaskEmpty } from '../../features/tasks/components/TaskEmpty';
import { TaskFilter } from '../../features/tasks/components/TaskFilter';
import { useTaskListQuery } from '../../features/tasks/hooks';
import type { TaskListParams, TaskStatus } from '../../features/tasks/types';

type TaskViewMode = 'card' | 'list';

// 任务列表页：组合筛选 UI、服务端查询 hook、防抖搜索和节流刷新。
export function TaskListPage() {
  const [keyword, setKeyword] = useState('');
  const [status, setStatus] = useState<TaskStatus | 'all'>('all');
  const [viewMode, setViewMode] = useLocalStorageState<TaskViewMode>('task-list-view-mode', {
    defaultValue: 'card',
  });
  const debouncedKeyword = useDebounce(keyword, { wait: 300 });
  const navigate = useNavigate();

  const queryParams = useMemo<TaskListParams>(
    () => ({
      keyword: debouncedKeyword.trim() || undefined,
      status: status === 'all' ? undefined : status,
    }),
    [debouncedKeyword, status],
  );

  const { data, error, isError, isFetching, isPending, refetch } = useTaskListQuery(queryParams);
  const { run: throttledRefresh } = useThrottleFn(() => void refetch(), { wait: 1000 });
  const safeViewMode = viewMode ?? 'card';

  useEffect(() => {
    document.title = '任务列表 - Mini Task Workspace';
  }, []);

  return (
    <section className="animate-soft-rise">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-teal-700 dark:text-teal-200">Tasks</p>
          <h2 className="mt-2 font-display text-4xl font-black tracking-tight">任务列表</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">服务端数据由 TanStack Query 管理，输入关键词 300ms 防抖后再请求。</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            className="rounded-full bg-white px-4 py-2 text-sm font-black text-slate-600 shadow-sm hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            onClick={() => setViewMode(safeViewMode === 'card' ? 'list' : 'card')}
          >
            视图：{safeViewMode === 'card' ? '卡片' : '列表'}
          </button>
          <button
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-black text-white shadow-sm hover:bg-slate-800 disabled:opacity-60 dark:bg-white dark:text-slate-950"
            disabled={isFetching}
            onClick={throttledRefresh}
          >
            {isFetching ? '刷新中...' : '节流刷新'}
          </button>
        </div>
      </div>

      <TaskFilter keyword={keyword} status={status} onKeywordChange={setKeyword} onStatusChange={setStatus} />

      <div className="mt-5 text-sm font-bold text-slate-500 dark:text-slate-400">
        {isFetching && !isPending ? '后台刷新中...' : `共 ${data?.total ?? 0} 个任务`}
      </div>

      <div className="mt-5">
        {isPending ? <Loading text="正在读取任务列表" /> : null}
        {isError ? <ErrorState message={error instanceof Error ? error.message : '任务列表加载失败'} onRetry={() => void refetch()} /> : null}
        {!isPending && !isError && data?.list.length === 0 ? <TaskEmpty /> : null}
        {!isPending && !isError && data && data.list.length > 0 ? (
          <div className={safeViewMode === 'card' ? 'grid gap-5 md:grid-cols-2' : 'grid gap-4'}>
            {data.list.map((task) => (
              <TaskCard key={task.id} task={task} viewMode={safeViewMode} onClick={(taskId) => navigate(`/tasks/${taskId}`)} />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
