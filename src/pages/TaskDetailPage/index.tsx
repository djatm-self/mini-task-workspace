import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ErrorState } from '../../components/ErrorState';
import { Loading } from '../../components/Loading';
import { TaskStatusBadge } from '../../features/tasks/components/TaskStatusBadge';
import { useTaskDetailQuery } from '../../features/tasks/hooks';

// 任务详情页：从路由读取 taskId，通过 query hook 获取服务端详情数据。
export function TaskDetailPage() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { data, error, isError, isPending, refetch } = useTaskDetailQuery(taskId);

  useEffect(() => {
    document.title = '任务详情 - Mini Task Workspace';
  }, []);

  if (isPending) {
    return <Loading text="正在读取任务详情" />;
  }

  if (isError || !data) {
    return <ErrorState message={error instanceof Error ? error.message : '任务详情加载失败'} onRetry={() => void refetch()} />;
  }

  return (
    <section className="animate-soft-rise">
      <button className="mb-6 rounded-full bg-white px-4 py-2 text-sm font-black text-slate-600 shadow-sm hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-200" onClick={() => navigate('/tasks')}>
        返回任务列表
      </button>

      <article className="overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white/85 shadow-card backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
        <div className="border-b border-slate-200 bg-slate-950 p-8 text-white dark:border-slate-800 dark:bg-white dark:text-slate-950">
          <div className="flex flex-wrap items-center gap-2">
            <TaskStatusBadge status={data.status} />
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-black uppercase dark:bg-slate-950/10">{data.priority}</span>
          </div>
          <h2 className="mt-5 font-display text-4xl font-black tracking-tight">{data.title}</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 opacity-80">{data.description}</p>
        </div>

        <div className="grid gap-6 p-8 md:grid-cols-3">
          <div className="rounded-[1.5rem] bg-slate-50 p-5 dark:bg-slate-950">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Owner</p>
            <p className="mt-2 text-lg font-black">{data.owner}</p>
          </div>
          <div className="rounded-[1.5rem] bg-slate-50 p-5 dark:bg-slate-950">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Due Date</p>
            <p className="mt-2 text-lg font-black">{data.dueDate}</p>
          </div>
          <div className="rounded-[1.5rem] bg-slate-50 p-5 dark:bg-slate-950">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Task ID</p>
            <p className="mt-2 text-lg font-black">{data.id}</p>
          </div>
        </div>

        <div className="px-8 pb-8">
          <p className="text-sm font-black text-slate-500 dark:text-slate-300">标签</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {data.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-teal-100 px-3 py-1 text-xs font-black text-teal-800 dark:bg-teal-300/15 dark:text-teal-100">
                #{tag}
              </span>
            ))}
          </div>
          <Link className="mt-8 inline-flex rounded-full border border-slate-300 px-5 py-3 text-sm font-black hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800" to="/settings">
            去设置页看看全局状态
          </Link>
        </div>
      </article>
    </section>
  );
}
