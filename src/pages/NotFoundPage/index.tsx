import { Link } from 'react-router-dom';

// 404 页面：兜底路由，提供返回入口。
export function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f6efe1] px-6 text-slate-950 dark:bg-slate-950 dark:text-white">
      <section className="max-w-xl rounded-[2.5rem] border border-white/70 bg-white/80 p-10 text-center shadow-card backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
        <p className="font-display text-8xl font-black text-teal-600">404</p>
        <h1 className="mt-4 font-display text-3xl font-black">页面走丢了</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-300">这个 Demo 只保留少量页面，用来突出企业项目结构本身。</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link className="rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white dark:bg-white dark:text-slate-950" to="/tasks">
            返回任务列表
          </Link>
          <Link className="rounded-full border border-slate-300 px-5 py-3 text-sm font-black hover:bg-white dark:border-slate-700 dark:hover:bg-slate-800" to="/login">
            返回登录页
          </Link>
        </div>
      </section>
    </main>
  );
}
